import {
  Trash2,
  Edit3,
} from 'lucide-react';
import { money, type Room, type Branch } from '../../lib/api';
import { Status } from '../shared/Shared';

// Admin component 3: rooms table with edit and delete controls.
export function RoomsTable({
  rooms,
  branches,
  onEdit,
  onDelete,
}: {
  rooms: Room[];
  branches: Branch[];
  onEdit: (r: Room) => void;
  onDelete: (r: Room) => void;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Room</th>
            <th>Branch</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Price / night</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((r) => (
            <tr key={r.id}>
              <td>
                <span className="table-name">
                  <img src={r.image} alt="" />
                  {r.name}
                </span>
              </td>
              <td>{branches.find((b) => b.id === r.branchId)?.city}</td>
              <td>{r.type}</td>
              <td>{r.capacity} guests</td>
              <td>{money(r.price)}</td>
              <td>
                <Status value={r.available ? 'available' : 'unavailable'} />
              </td>
              <td>
                <button
                  className="table-action"
                  title="Edit room"
                  onClick={() => onEdit(r)}
                >
                  <Edit3 size={17} />
                </button>
                <button
                  className="table-action red"
                  title="Delete room"
                  onClick={() => onDelete(r)}
                >
                  <Trash2 size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Also exported under the component file's name.
export { RoomsTable as AdminRooms };
