export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
  const isCompleted = task.status === 'completed';

  return (
    <div className={`task-card ${isCompleted ? 'task-card-done' : ''}`}>

      {/* Checkbox */}
      <input
        type="checkbox"
        className="task-checkbox"
        checked={isCompleted}
        onChange={() => onToggle(task)}
      />

      {/* Body */}
      <div className="task-card-body">
        <div className={`task-card-title ${isCompleted ? 'completed' : ''}`}>
          {task.title}
        </div>

        {task.description && (
          <p className="task-card-description">{task.description}</p>
        )}

        <div className="task-card-footer">
          <div className="task-card-badges">
            <span className={`badge badge-priority-${task.priority}`}>
              {task.priority}
            </span>
            <span className={`badge badge-status-${task.status}`}>
              {task.status}
            </span>
          </div>

          <div className="task-card-actions">
            <button className="btn-edit" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
