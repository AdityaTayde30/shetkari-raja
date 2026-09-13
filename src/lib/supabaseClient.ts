import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://aqloqkqyyasmqcdbhqgi.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_7HqWyg0I2OfbXn-wiG2E_A_Mav04oz3';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface AppointmentBookingRecord {
  id?: string;
  token_no: string;
  mandi_name: string;
  crop_year: string;
  marketing_season: string;
  farmer_reg_no: string;
  farmer_name: string;
  farmer_address: string;
  farmer_mobile: string;
  commodity: string;
  variety: string;
  schedule_date: string;
  scheduled_time: string;
  msp_per_qtl: number;
  status: string;
  created_at?: string;
}

export interface SaveBookingResult {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
  isTableMissing?: boolean;
}

/**
 * Saves appointment / token booking details to Supabase table: appointment_bookings
 */
export async function saveAppointmentBooking(
  booking: AppointmentBookingRecord
): Promise<SaveBookingResult> {
  try {
    const { data, error } = await supabase
      .from('appointment_bookings')
      .insert([
        {
          token_no: booking.token_no,
          mandi_name: booking.mandi_name,
          crop_year: booking.crop_year,
          marketing_season: booking.marketing_season,
          farmer_reg_no: booking.farmer_reg_no,
          farmer_name: booking.farmer_name,
          farmer_address: booking.farmer_address,
          farmer_mobile: booking.farmer_mobile,
          commodity: booking.commodity,
          variety: booking.variety,
          schedule_date: booking.schedule_date,
          scheduled_time: booking.scheduled_time,
          msp_per_qtl: booking.msp_per_qtl,
          status: booking.status || 'BOOKED',
          created_at: new Date().toISOString()
        }
      ])
      .select();

    if (error) {
      console.warn('Supabase insert warning:', error);
      const isTableMissing = error.code === '42P01' || error.message?.toLowerCase().includes('relation') || error.message?.toLowerCase().includes('not found');
      return {
        success: false,
        message: isTableMissing 
          ? 'Supabase table "appointment_bookings" does not exist yet. Please run the provided SQL in your Supabase SQL Editor.'
          : `Supabase Error: ${error.message}`,
        error: error.message,
        isTableMissing
      };
    }

    return {
      success: true,
      message: 'Successfully saved appointment to Supabase backend!',
      data
    };
  } catch (err: any) {
    console.error('Supabase unexpected error:', err);
    return {
      success: false,
      message: err?.message || 'Network error while connecting to Supabase.',
      error: String(err)
    };
  }
}

/**
 * Fetches all appointments from Supabase table: appointment_bookings
 */
export async function fetchAppointmentBookings(): Promise<AppointmentBookingRecord[]> {
  try {
    const { data, error } = await supabase
      .from('appointment_bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Could not fetch from Supabase:', error.message);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Failed to fetch from Supabase:', err);
    return [];
  }
}

/**
 * Checks connectivity to Supabase
 */
export async function testSupabaseConnection(): Promise<{ connected: boolean; message: string }> {
  try {
    const { error } = await supabase.from('appointment_bookings').select('id').limit(1);
    if (error) {
      if (error.code === '42P01') {
        return { connected: true, message: 'Connected to Supabase! (Table "appointment_bookings" needs to be created)' };
      }
      return { connected: false, message: error.message };
    }
    return { connected: true, message: 'Connected to Supabase "appointment_bookings" table!' };
  } catch (err: any) {
    return { connected: false, message: err?.message || 'Connection failed' };
  }
}

/**
 * Updates status of an appointment booking in Supabase
 */
export async function updateAppointmentBookingStatus(
  tokenNo: string,
  newStatus: string
): Promise<{ success: boolean; message: string }> {
  try {
    const { error } = await supabase
      .from('appointment_bookings')
      .update({ status: newStatus })
      .eq('token_no', tokenNo);

    if (error) {
      return { success: false, message: error.message };
    }
    return { success: true, message: `Status updated to ${newStatus}` };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Failed to update status' };
  }
}

/**
 * Deletes an appointment booking from Supabase
 */
export async function deleteAppointmentBooking(
  tokenNo: string
): Promise<{ success: boolean; message: string }> {
  try {
    const { error } = await supabase
      .from('appointment_bookings')
      .delete()
      .eq('token_no', tokenNo);

    if (error) {
      return { success: false, message: error.message };
    }
    return { success: true, message: 'Booking removed from Supabase' };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Failed to delete booking' };
  }
}

/**
 * Interface for Admin Account
 */
export interface AdminAccountRecord {
  id?: string;
  username: string;
  email: string;
  full_name: string;
  password_hash: string;
  security_pin?: string;
  created_at?: string;
}

/**
 * Fetches the single registered admin from Supabase (if exists)
 */
export async function getSupabaseAdminAccount(): Promise<AdminAccountRecord | null> {
  try {
    const { data, error } = await supabase
      .from('portal_admins')
      .select('*')
      .limit(1)
      .maybeSingle();

    if (error) {
      // If table doesn't exist yet or other error, return null
      return null;
    }
    return data || null;
  } catch {
    return null;
  }
}

/**
 * Saves single admin account to Supabase portal_admins table
 */
export async function saveSupabaseAdminAccount(
  admin: AdminAccountRecord
): Promise<{ success: boolean; message: string }> {
  try {
    // Check if an admin already exists in Supabase
    const existing = await getSupabaseAdminAccount();
    if (existing) {
      return { 
        success: false, 
        message: 'Registration is locked. An admin account has already been registered in the database.' 
      };
    }

    const { data, error } = await supabase
      .from('portal_admins')
      .insert([admin])
      .select();

    if (error) {
      // If table does not exist, we still allow local registration to succeed seamlessly
      return { success: false, message: error.message };
    }
    return { success: true, message: 'Admin account saved to cloud database!' };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Failed to save admin to cloud database.' };
  }
}
