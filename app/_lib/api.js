"use client";
import { supabase } from "../utils/supabaseClient";

// Fetch all bookings
export async function getNewBookings() {
  const { data, error } = await supabase.from("booking").select("*"); // table: booking
  if (error) return { data: null, error };
  return { data, error: null };
}

// Fetch bookings filtered by date
export async function getBookingsByDate(date) {
  if (!date) return { data: null, error: new Error("date required") };

  const { data, error } = await supabase
    .from("booking") // table: booking
    .select("*")
    .eq("date", date)
    .order("time", { ascending: true });

  if (error) return { data: null, error };
  return { data, error: null };
}

// Add a new booking
export async function addBooking(bookingDetail) {
  if (!bookingDetail || typeof bookingDetail !== "object")
    return { data: null, error: new Error("bookingDetail object required") };

  const { data, error } = await supabase
    .from("booking") // table: booking
    .insert([bookingDetail])
    .select()
    .single();

  if (error) return { data: null, error };
  return { data, error: null };
}

// Get total guests per date
export async function getGuestStats() {
  const { data, error } = await supabase
    .from("booking") // table: booking
    .select("date, guest"); // column: guest

  if (error) return { data: null, error };

  const map = {};
  for (const row of data) {
    const d = row.date;
    const g = Number(row.guest ?? 0); // column: guest
    map[d] = (map[d] || 0) + g;
  }

  const result = Object.entries(map).map(([date, guest]) => ({
    date,
    guest,
  }));

  return { data: result, error: null };
}

// Get peak times (number of bookings per time)
export async function getPeakTimeStats() {
  const { data, error } = await supabase.from("booking").select("time");

  if (error) return { data: null, error };

  const map = {};
  for (const row of data) {
    const t = row.time;
    map[t] = (map[t] || 0) + 1;
  }

  const result = Object.entries(map).map(([time, count]) => ({ time, count }));
  result.sort((a, b) => b.count - a.count);
  return { data: result, error: null };
}
