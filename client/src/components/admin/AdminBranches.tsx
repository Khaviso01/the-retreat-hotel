import { type Branch } from '../../lib/api';

// Display branch photographs and addresses with access to the branch editor.
export function BranchManager({
  branches,
  onEdit,
}: {
  branches: Branch[];
  onEdit: (b: Branch) => void;
}) {
  return (
    <div className="admin-branch-grid">
      {branches.map((b) => (
        <article className="admin-branch" key={b.id}>
          <img src={b.image} alt={b.name} />
          <div>
            <h3>{b.name}</h3>
            <p>{b.address}</p>
            <button
              className="btn outline small"
              onClick={() => onEdit(b)}
            >
              Edit Branch
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export { BranchManager as AdminBranches };
