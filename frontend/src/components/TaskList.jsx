import TaskCard from './TaskCard';

export default function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <p>No tasks found.</p>
        <span>Create a new task or adjust your filters.</span>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
