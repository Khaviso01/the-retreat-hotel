
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star, Trash2 } from 'lucide-react';

import {
  api,
  send,
  money,
  type Stats,
  type Branch,
  type Room,
  type Booking,
  type User,
} from '../lib/api';

import { useApp } from '../context/AppContext';

import {
  AdminSidebar,
  PageTitle,
  Loading,
  Empty,
  Status,
} from '../components/shared/Shared';

import { StatsCards } from '../components/admin/Dashboard';
import { AdminSearch } from '../components/admin/Heading';
import { RoomsTable } from '../components/admin/AdminRooms';
import { RoomForm } from '../components/admin/RoomForm';
import { BookingsTable } from '../components/admin/AdminBookings';
import { BranchManager } from '../components/admin/AdminBranches';
import { BranchForm } from '../components/admin/BranchForm';
import { UsersTable } from '../components/admin/AdminUsers';
import { NotificationComposer } from '../components/admin/AdminNotifications';
import { RevenueChart } from '../components/admin/Reports';
import { AdminFeedback } from '../components/admin/AdminReviews';

// Admin layout is protected by both client routing and server role checks.
export function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">{children}</main>
    </div>
  );
}

// Fetch admin data from the API and provide a reload function.
function useAdminData<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState('');

  // Fetch the requested data and capture any request errors.
  const reload = () =>
    api<T>(path)
      .then(setData)
      .catch(e => setError(e.message));

  // Reload data whenever the API path changes.
  useEffect(() => {
    reload();
  }, [path]);

  return { data, error, reload };
}

// Display dashboard statistics, revenue analytics, and recent bookings.
export function AdminDashboard() {
  const { data: stats } = useAdminData<Stats>('/admin/stats');
  const { data: bookings } = useAdminData<Booking[]>('/bookings');
  const { data: users } = useAdminData<User[]>('/admin/users');
  const { data: rooms } = useAdminData<Room[]>('/rooms');

  return (
    <AdminLayout>
      <PageTitle
        title="Dashboard"
        subtitle="Welcome to The Retreat administration"
      />

      {stats ? <StatsCards stats={stats} /> : <Loading />}

      <div className="admin-dashboard-grid">
        <div className="panel">
          <RevenueChart bookings={bookings || []} />
        </div>

        <div className="panel">
          <h3>Recent Bookings</h3>

          <div className="table-wrap recent-bookings-table">
            <table><thead><tr><th>Customer</th><th>Room / reference</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>{bookings?.slice(0, 5).map(b => <tr key={b.id}>
                <td>{users?.find(u => u.id === b.userId)?.name || (users ? 'Unknown customer' : 'Name unavailable')}</td>
                <td>{rooms?.find(r => r.id === b.roomId)?.name || '—'}<small className="recent-reference">{b.id}</small></td>
                <td>{money(b.total)}</td><td><Status value={b.status} /></td>
              </tr>)}</tbody></table>
          </div>

          <Link to="/admin/bookings">
            View All Bookings
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
}

// Manage hotel rooms, including searching, adding, editing, and deleting.
export function AdminRooms() {
  const { data: rooms, reload } = useAdminData<Room[]>('/rooms');
  const { data: branches } = useAdminData<Branch[]>('/branches');

  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Room | null>(null);
  const [form, setForm] = useState(false);

  const { toast, confirm } = useApp();

  // Create a new room or update the currently selected room.
  const save = async (v: Omit<Room, 'id'>) => {
    await send(
      editing ? '/admin/rooms/' + editing.id : '/admin/rooms',
      editing ? 'PATCH' : 'POST',
      v
    );

    toast(
      editing
        ? 'Room updated successfully!'
        : 'Room added successfully!'
    );

    setForm(false);
    setEditing(null);
    reload();
  };

  // Request confirmation before permanently deleting a room.
  const del = (room: Room) =>
    confirm(`Permanently delete ${room.name}?`, async () => {
      await send('/admin/rooms/' + room.id, 'DELETE');
      toast('Room deleted successfully!');
      reload();
    });

  return (
    <AdminLayout>
      <PageTitle
        title={
          form
            ? editing
              ? 'Edit Room'
              : 'Add New Room'
            : 'Manage Rooms'
        }
        subtitle="Create, update, and manage room availability"
        action={
          !form && (
            <button
              className="btn"
              onClick={() => {
                setEditing(null);
                setForm(true);
              }}
            >
              <Plus size={16} />
              Add Room
            </button>
          )
        }
      />

      {form && branches ? (
        <div className="panel">
          <RoomForm
            key={editing?.id || 'new'}
            branches={branches}
            initial={editing}
            onSave={save}
            onCancel={() => setForm(false)}
          />
        </div>
      ) : (
        <div className="panel">
          <AdminSearch
            value={search}
            onChange={setSearch}
            placeholder="Search rooms by name or type..."
          />

          {rooms && branches ? (
            <RoomsTable
              rooms={rooms.filter(r =>
                (r.name + ' ' + r.type)
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )}
              branches={branches}
              onEdit={r => {
                setEditing(r);
                setForm(true);
              }}
              onDelete={del}
            />
          ) : (
            <Loading />
          )}
        </div>
      )}
    </AdminLayout>
  );
}

// Display guest bookings and allow administrators to update their statuses.
export function AdminBookings() {
  const { data: bookings, reload } =
    useAdminData<Booking[]>('/bookings');

  const { data: rooms } = useAdminData<Room[]>('/rooms');
  const { data: users } = useAdminData<User[]>('/admin/users');
  const { confirm, toast } = useApp();

  const [busyId, setBusyId] = useState<string | null>(null);

  // Verify payment independently of reservation approval.
  const verify = async (b: Booking) => {
    if (busyId) return;
    setBusyId(b.id);
    try {
      await send('/payments/verify', 'POST', { bookingId: b.id });
      toast('Payment verified. Booking is ready for approval.');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Payment verification failed.');
    } finally {
      await reload();
      setBusyId(null);
    }
  };

  const approve = (b: Booking) => confirm(`Approve booking ${b.id}?`, async () => {
    if (busyId) return;
    setBusyId(b.id);
    try {
      await send('/bookings/' + b.id, 'PATCH', { status: 'confirmed' });
      toast('Booking approved.');
      await reload();
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Approval failed.');
    } finally { setBusyId(null); }
  });

  const cancel = (b: Booking) => confirm(`Cancel booking ${b.id}?${b.paymentStatus === 'success' ? ' Payment refunds must be handled separately.' : ''}`, async () => {
    try {
      await send('/bookings/' + b.id, 'PATCH', { status: 'cancelled' });
      toast('Booking cancelled.');
      await reload();
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Cancellation failed.');
    }
  });

  return (
    <AdminLayout>
      <PageTitle
        title="Manage Bookings"
        subtitle="Verify payments, approve and manage guest reservations"
      />

      <div className="panel">
        {bookings && rooms ? (
          <BookingsTable
            bookings={bookings}
            rooms={rooms}
            users={users ?? []}
            usersLoaded={!!users}
            onCancel={cancel}
            onApprove={approve}
            onVerify={verify}
            busyId={busyId}
          />
        ) : (
          <Loading />
        )}
      </div>
    </AdminLayout>
  );
}

// Display hotel branches and allow administrators to edit their details.


// Present administrator branches data and relevant management controls.
export function AdminBranches() {
  const { data: branches, reload } =
    useAdminData<Branch[]>('/branches');

  const [editing, setEditing] = useState<Branch | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const { toast } = useApp();

  // Open empty form to add a branch
  const handleAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  // Open existing branch for editing
  const handleEdit = (branch: Branch) => {
    setEditing(branch);
    setFormOpen(true);
  };

  // Close form
  const handleCancel = () => {
    setEditing(null);
    setFormOpen(false);
  };

  // Add or update branch
  const handleSave = async (values: Branch) => {
    if (editing) {
      await send(
        '/admin/branches/' + editing.id,
        'PATCH',
        values
      );

      toast('Branch updated successfully!');
    } else {
      const { id, ...newBranch } = values;

      await send(
        '/admin/branches',
        'POST',
        newBranch
      );

      toast('Branch added successfully!');
    }

    handleCancel();
    reload();
  };

  return (
    <AdminLayout>
      <PageTitle
        title={
          formOpen
            ? editing
              ? 'Edit Branch'
              : 'Add New Branch'
            : 'Manage Branches'
        }
        subtitle="Create, update, and manage hotel branches"
        action={
          !formOpen && (
            <button
              type="button"
              className="btn"
              onClick={handleAdd}
            >
              <Plus size={17} />
              Add Branch
            </button>
          )
        }
      />

      {formOpen ? (
        <div className="panel">
          <BranchForm
            key={editing?.id ?? 'new'}
            branch={editing}
            onCancel={handleCancel}
            onSave={handleSave}
          />
        </div>
      ) : branches ? (
        <BranchManager
          branches={branches}
          onEdit={handleEdit}
        />
      ) : (
        <Loading />
      )}
    </AdminLayout>
  );
}



// Manage registered guest and administrator accounts, including their access roles.
export function AdminUsers() {
  const { data: users, reload } =
    useAdminData<User[]>('/admin/users');

  const { toast, confirm } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'GUEST' as 'GUEST' | 'ADMIN',
  });

  // Create a user through the admin API.
  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      await send('/admin/users', 'POST', form);

      toast('User added successfully!');
      setShowForm(false);
      setForm({
        name: '',
        email: '',
        password: '',
        role: 'GUEST',
      });
      reload();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to add user.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Confirm changes to an existing user's role.
  const handleRoleChange = (
    user: User,
    role: 'GUEST' | 'ADMIN'
  ) => {
    if (user.role.toUpperCase() === 'ADMIN' || user.role.toUpperCase() === role) return;

    confirm(
      `Change ${user.name}'s role to ${role}?`,
      async () => {
        try {
          await send(
            `/admin/users/${user.id}/role`,
            'PATCH',
            { role }
          );

          toast('User role updated successfully!');
          reload();
        } catch (err) {
          toast(
            err instanceof Error
              ? err.message
              : 'Failed to update user role.'
          );
        }
      }
    );
  };

  // Remove a user after confirmation.
  const handleDeleteUser = (user: User) => {
    if (user.role.toUpperCase() === 'ADMIN') return;
    confirm(
      `Are you sure you want to remove ${user.name}? This action cannot be undone.`,
      async () => {
        try {
          // Delete the user through the admin API.
          await send(
            `/admin/users/${user.id}`,
            'DELETE'
          );

          toast('User removed successfully!');

          // Refresh the users table.
          reload();
        } catch (err) {
          toast(
            err instanceof Error
              ? err.message
              : 'Failed to remove user.'
          );
        }
      }
    );
  };

  return (
    <AdminLayout>
      <PageTitle
        title="Manage Users"
        subtitle="Add users and manage access permissions"
        action={
          !showForm && (
            <button
              type="button"
              className="btn"
              onClick={() => setShowForm(true)}
            >
              <Plus size={17} />
              Add User
            </button>
          )
        }
      />

      {showForm && (
        <div className="panel">
          <h3>Add New User</h3>

          <form
            className="admin-user-form"
            onSubmit={handleAddUser}
          >
            <label>
              Full Name
              <input
                required
                value={form.name}
                onChange={e =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                placeholder="Enter full name"
              />
            </label>

            <label>
              Email Address
              <input
                required
                type="email"
                value={form.email}
                onChange={e =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                placeholder="Enter email address"
              />
            </label>

            <label>
              Password
              <input
                required
                type="password"
                minLength={8}
                value={form.password}
                onChange={e =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
                placeholder="Minimum 8 characters"
              />
            </label>

            <label>
              Assign Role
              <select
                value={form.role}
                onChange={e =>
                  setForm({
                    ...form,
                    role: e.target.value as
                      'GUEST' | 'ADMIN',
                  })
                }
              >
                <option value="GUEST">Guest</option>
                <option value="ADMIN">Admin</option>
              </select>
            </label>

            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}

            <div className="form-actions">
              <button
                type="button"
                className="btn secondary"
                onClick={() => {
                  setShowForm(false);
                  setError('');
                }}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Add User'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="panel">
        <h3>Registered Users</h3>

        {users ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Current Role</th>
                  <th>Assign Role</th>
                  <th>Remove</th>
                </tr>
              </thead>

              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      {user.role.toUpperCase() === 'ADMIN' ? <span>Admin</span> : (
                      <select
                        aria-label={`Role for ${user.name}`}
                        value={user.role.toUpperCase()}
                        onChange={e =>
                          handleRoleChange(
                            user,
                            e.target.value as
                            'GUEST' | 'ADMIN'
                          )
                        }
                      >
                        <option value="GUEST">
                          Guest
                        </option>
                        <option value="ADMIN">
                          Admin
                        </option>
                      </select>
                      )}
                    </td>
                    <td>
                      {user.role.toUpperCase() === 'ADMIN' ? <span className="protected-account">Protected</span> : (
                      <button
                        type="button"
                        className="btn-delete-user"
                        onClick={() => handleDeleteUser(user)}
                        title={`Remove ${user.name}`}
                        aria-label={`Remove ${user.name}`}
                      >
                        <Trash2 size={17} />
                        Remove
                      </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Loading />
        )}
      </div>
    </AdminLayout>
  );
}

// Display guest reviews, including ratings and written feedback.

// Present administrator reviews data and relevant management controls.
export function AdminReviews() {
  const { data: reviews } = useAdminData<{
    id: string;
    text: string;
    rating: number;
    branchId: string;
    createdAt: string;
    user?: { name: string };
    branch?: { name: string };
  }[]>('/reviews');

  const { data: branches } =
    useAdminData<Branch[]>('/branches');

  return (
    <AdminLayout>
      <PageTitle
        title="Guest Reviews"
        subtitle="Monitor hotel ratings and guest feedback"
      />

      {/* Overall ratings for each hotel branch */}
      <div className="admin-cards">
        {branches?.map(branch => (
          <div className="panel" key={branch.id}>
            <h3>{branch.name}</h3>

            <div className="branch-rating">
              <Star
                size={20}
                fill="#FACC15"
                color="#FACC15"
              />

              {branch.reviewCount ? (
                <>
                  <strong>{branch.rating.toFixed(1)} / 5</strong>
                  <span className="muted">
                    ({branch.reviewCount} reviews)
                  </span>
                </>
              ) : (
                <span className="muted">Not yet rated</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Individual guest reviews */}
      <h1 className="admin-review-title">Guest Feedback</h1>

      <div className="admin-cards">
        {reviews?.length ? (
          reviews.map(review => (
            <div className="panel" key={review.id}>
              <div className="branch-rating">
                <Star
                  size={18}
                  fill="#FACC15"
                  color="#FACC15"
                />

                <strong>{review.rating} / 5</strong>
              </div>

              <p>{review.text}</p>

              <strong>
                {review.user?.name ?? 'Guest'}
              </strong>

              <p className="muted">
                {review.branch?.name ?? review.branchId}
              </p>

              {review.createdAt && (
                <small className="muted">
                  {new Date(review.createdAt)
                    .toLocaleDateString('en-ZA')}
                </small>
              )}
            </div>
          ))
        ) : (
          <Empty message="No reviews yet." />
        )}
      </div>
    </AdminLayout>
  );
}


// Send notifications and announcements to registered guests.
export function AdminNotifications() {
  const { toast } = useApp();

  return (
    <AdminLayout>
      <PageTitle
        title="Notifications"
        subtitle="Send updates and offers to registered guests"
      />

      <div className="panel">
        <NotificationComposer
          onSend={async (title, message) => {
            const result = await send<{ sent: number }>(
              '/admin/notifications',
              'POST',
              { title, message }
            );

            toast(
              `Notification sent to ${result.sent} guests.`
            );
          }}
        />
      </div>
    </AdminLayout>
  );
}
