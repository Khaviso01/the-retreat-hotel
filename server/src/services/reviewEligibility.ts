// Booking dates are stored as UTC date-only values. Require the checkout day to have ended in South Africa.
export function reviewCutoff(now = new Date()): Date {
  const local = new Date(now.getTime() + 2 * 60 * 60 * 1000);
  return new Date(local.toISOString().slice(0, 10) + 'T00:00:00.000Z');
}

export function completedStay(booking: { status: string; paymentStatus: string; checkOut: Date }): boolean {
  return booking.status === 'CONFIRMED' && booking.paymentStatus === 'SUCCESS' && booking.checkOut < reviewCutoff();
}
