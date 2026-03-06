import { useState, useEffect } from 'react';
import StatsModal from './components/StatsModal';
import { getTasks, createTask, updateTask, deleteTask } from './api';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [showStats, setShowStats] = useState(false);

  async function fetchTasks() {
    const params = {};
    if (filter !== 'all') params.status = filter;
    if (search) params.search = search;
    const res = await getTasks(params);
    setTasks(res.data);
  }

  useEffect(() => { fetchTasks(); }, [filter, search]);

  async function handleSave(form) {
    if (form.id) await updateTask(form.id, form);
    else await createTask(form);
    setModal(null);
    fetchTasks();
  }

  async function handleDelete(id) {
    await deleteTask(id);
    fetchTasks();
  }

  async function handleToggle(task) {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    await updateTask(task.id, { status: newStatus });
    fetchTasks();
  }

  const filters = ['all', 'pending', 'in-progress', 'completed'];

  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div>
      {/* ── Header ── */}
      <div className="page-header">
        <div>
          <h1>Task Manager</h1>
          <p className="page-subtitle">Laravel · React · MySQL</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-secondary" onClick={() => setShowStats(true)}>
            See Stats
          </button>
          <button className="btn-primary" onClick={() => setModal('new')}>
            + New Task
          </button>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card">
          <span className="stat-value stat-blue">{stats.inProgress}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="stat-card">
          <span className="stat-value stat-green">{stats.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      {/* ── Search + Filters ── */}
      <div className="toolbar">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          {filters.map(s => (
            <button
              key={s}
              className={`filter-btn ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* ── Task List ── */}
      <TaskList
        tasks={tasks}
        onEdit={setModal}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />

      {/* ── Modal ── */}
      {modal !== null && (
        <TaskModal
          task={modal === 'new' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

       {/* ── Stats Modal ── */}
      {showStats && (
        <StatsModal tasks={tasks} onClose={() => setShowStats(false)} />
      )}
    </div>
  );
}
