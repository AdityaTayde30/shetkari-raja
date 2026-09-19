import { 
  getSupabaseAdminAccount, 
  saveSupabaseAdminAccount, 
  AdminAccountRecord 
} from './supabaseClient';

const LOCAL_STORAGE_ADMIN_KEY = 'shetkari_admin_account_v1';
const LOCAL_STORAGE_SESSION_KEY = 'shetkari_admin_session_v1';

export interface AdminProfile {
  id?: string;
  username: string;
  email: string;
  fullName: string;
  createdAt: string;
  securityPin?: string;
}

export interface StoredAdminAccount extends AdminProfile {
  passwordHash: string; // Plain/Base64 hashed in client
}

// Simple base64 encoder for storage obfuscation
function hashPassword(pwd: string): string {
  try {
    return btoa(`salt_shetkari_${pwd}_2025`);
  } catch {
    return `hash_${pwd}`;
  }
}

/**
 * Checks if the single admin slot has already been claimed/registered.
 * Checks both local storage and the Supabase portal_admins table.
 */
export async function isSingleAdminRegistered(): Promise<boolean> {
  // 1. Check local storage
  const localData = localStorage.getItem(LOCAL_STORAGE_ADMIN_KEY);
  if (localData) {
    return true;
  }

  // 2. Only query remote if user is on admin routes or hash includes admin
  if (typeof window !== 'undefined' && !window.location.hash.includes('admin')) {
    return false;
  }

  // 3. Check remote Supabase database
  try {
    const remoteAdmin = await getSupabaseAdminAccount();
    if (remoteAdmin) {
      // Sync to local cache
      const cachedAdmin: StoredAdminAccount = {
        id: remoteAdmin.id,
        username: remoteAdmin.username,
        email: remoteAdmin.email,
        fullName: remoteAdmin.full_name,
        passwordHash: remoteAdmin.password_hash,
        securityPin: remoteAdmin.security_pin,
        createdAt: remoteAdmin.created_at || new Date().toISOString()
      };
      localStorage.setItem(LOCAL_STORAGE_ADMIN_KEY, JSON.stringify(cachedAdmin));
      return true;
    }
  } catch (err) {
    console.warn('Could not query Supabase for admin status:', err);
  }

  return false;
}

/**
 * Register the SINGLE admin slot.
 * If an admin already exists, this function will strictly refuse to create another.
 */
export async function registerSingleAdmin(data: {
  username: string;
  email: string;
  fullName: string;
  password: string;
  securityPin?: string;
}): Promise<{ success: boolean; message: string; admin?: AdminProfile }> {
  const alreadyExists = await isSingleAdminRegistered();
  if (alreadyExists) {
    return {
      success: false,
      message: 'Registration is closed. The single admin account has already been registered.'
    };
  }

  const pwdHash = hashPassword(data.password);
  const now = new Date().toISOString();

  const storedAdmin: StoredAdminAccount = {
    username: data.username.trim().toLowerCase(),
    email: data.email.trim().toLowerCase(),
    fullName: data.fullName.trim(),
    passwordHash: pwdHash,
    securityPin: data.securityPin?.trim(),
    createdAt: now
  };

  // 1. Save to local storage first (instant responsiveness)
  localStorage.setItem(LOCAL_STORAGE_ADMIN_KEY, JSON.stringify(storedAdmin));

  // 2. Also save to Supabase portal_admins table
  try {
    const supabasePayload: AdminAccountRecord = {
      username: storedAdmin.username,
      email: storedAdmin.email,
      full_name: storedAdmin.fullName,
      password_hash: pwdHash,
      security_pin: storedAdmin.securityPin,
      created_at: now
    };
    await saveSupabaseAdminAccount(supabasePayload);
  } catch (err) {
    console.warn('Remote Supabase admin save warning (local succeeded):', err);
  }

  const profile: AdminProfile = {
    username: storedAdmin.username,
    email: storedAdmin.email,
    fullName: storedAdmin.fullName,
    createdAt: storedAdmin.createdAt,
    securityPin: storedAdmin.securityPin
  };

  // Automatically log in newly created admin
  localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(profile));

  return {
    success: true,
    message: 'Admin account created successfully! The single admin slot is now permanently locked.',
    admin: profile
  };
}

/**
 * Log in with admin credentials
 */
export async function loginAdmin(
  usernameOrEmail: string,
  passwordAttempt: string
): Promise<{ success: boolean; message: string; admin?: AdminProfile }> {
  const cleanUser = usernameOrEmail.trim().toLowerCase();
  const pwdHash = hashPassword(passwordAttempt);

  // 1. Check local storage
  let localData = localStorage.getItem(LOCAL_STORAGE_ADMIN_KEY);
  let adminRecord: StoredAdminAccount | null = null;

  if (localData) {
    try {
      adminRecord = JSON.parse(localData);
    } catch {
      adminRecord = null;
    }
  }

  // 2. If not found locally, try fetching from Supabase
  if (!adminRecord) {
    try {
      const remote = await getSupabaseAdminAccount();
      if (remote) {
        adminRecord = {
          id: remote.id,
          username: remote.username,
          email: remote.email,
          fullName: remote.full_name,
          passwordHash: remote.password_hash,
          securityPin: remote.security_pin,
          createdAt: remote.created_at || new Date().toISOString()
        };
        localStorage.setItem(LOCAL_STORAGE_ADMIN_KEY, JSON.stringify(adminRecord));
      }
    } catch (e) {
      console.warn('Failed to query remote admin:', e);
    }
  }

  if (!adminRecord) {
    return {
      success: false,
      message: 'No admin account found. Please complete the one-time admin setup first.'
    };
  }

  // Check credentials
  const usernameMatch = adminRecord.username.toLowerCase() === cleanUser;
  const emailMatch = adminRecord.email.toLowerCase() === cleanUser;

  if (!usernameMatch && !emailMatch) {
    return {
      success: false,
      message: 'Invalid admin username or email address.'
    };
  }

  if (adminRecord.passwordHash !== pwdHash) {
    return {
      success: false,
      message: 'Incorrect password. Please verify your credentials.'
    };
  }

  const profile: AdminProfile = {
    id: adminRecord.id,
    username: adminRecord.username,
    email: adminRecord.email,
    fullName: adminRecord.fullName,
    createdAt: adminRecord.createdAt,
    securityPin: adminRecord.securityPin
  };

  localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(profile));

  return {
    success: true,
    message: 'Admin authentication successful.',
    admin: profile
  };
}

/**
 * Retrieve current active admin session
 */
export function getAdminSession(): AdminProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Log out of admin session
 */
export function logoutAdmin(): void {
  localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
}
