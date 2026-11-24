import { type Booking } from '../../lib/api';

// Admin component 10: dynamic monthly booking chart.
export function RevenueChart({
  bookings
}: {
  bookings: Booking[];
}) {
  // Get the current month and year.
  const today = new Date();

  // Generate the last 12 months dynamically.
  const months = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth() - (11 - index),
      1
    );

    const year = date.getFullYear();
    const month = date.getMonth();

    // Count bookings created during this month.
    const count = bookings.filter((booking) => {
      const bookingDate = new Date(booking.createdAt);

      return (
        !Number.isNaN(bookingDate.getTime()) &&
        bookingDate.getFullYear() === year &&
        bookingDate.getMonth() === month
      );
    }).length;

    return {
      key: `${year}-${month}`,
      label: date.toLocaleDateString('en-ZA', {
        month: 'short',
        year: '2-digit'
      }),
      count
    };
  });

const max = Math.max(
    1,
    ...months.map((month) => month.count)
  );

  return (
    <div className="report-chart">
      <h3>Bookings by Month (Last 12 Months)</h3>

      <div className="bars">
        {months.map((month) => (
          <div key={month.key}>
            <span
              title={`${month.label}: ${month.count} bookings`}
              style={{
                height:
                  month.count === 0
                    ? '0px'
                    : `${Math.max(8, (month.count / max) * 180)}px`
              }}
            />

            <small>{month.label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

// Also exported under the component file's name.
export { RevenueChart as Reports };
