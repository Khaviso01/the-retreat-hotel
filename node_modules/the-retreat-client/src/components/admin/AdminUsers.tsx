import { type User } from '../../lib/api';
import { Status } from '../shared/Shared';

// List registered accounts with their email addresses and access roles.
export function UsersTable({ users }: { users: User[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <Status value={u.role} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { UsersTable as AdminUsers };
