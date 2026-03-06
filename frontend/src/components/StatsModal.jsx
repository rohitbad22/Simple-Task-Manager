import { useEffect, useRef } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function StatsModal({ tasks, onClose }) {

  // ── Chart 1: Doughnut — tasks by status
  const statusData = {
    labels: ['Pending', 'In Progress', 'Completed'],
    datasets: [{
      data: [
        tasks.filter(t => t.status === 'pending').length,
        tasks.filter(t => t.status === 'in-progress').length,
        tasks.filter(t => t.status === 'completed').length,
      ],
      backgroundColor: ['#f1f5f9', '#dbeafe', '#d1fae5'],
      borderColor: ['#94a3b8', '#2563eb', '#16a34a'],
      borderWidth: 2,
    }]
  };

  // ── Chart 2: Bar — tasks by priority
  const priorityData = {
    labels: ['Low', 'Medium', 'High'],
    datasets: [{
      label: 'Tasks',
      data: [
        tasks.filter(t => t.priority === 'low').length,
        tasks.filter(t => t.priority === 'medium').length,
        tasks.filter(t => t.priority === 'high').length,
      ],
      backgroundColor: ['#dcfce7', '#fef3c7', '#fee2e2'],
      borderColor: ['#16a34a', '#d97706', '#dc2626'],
      borderWidth: 2,
      borderRadius: 6,
    }]
  };

  const barOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } }
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box stats-modal-box" onClick={e => e.stopPropagation()}>

        <div className="modal-header">
          <h2>Task Statistics</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="stats-modal-body">

          {tasks.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#94a3b8', padding: '40px 0' }}>
              No tasks yet to show stats for.
            </p>
          ) : (
            <>
              <div className="stats-chart-row">

                <div className="stats-chart-card">
                  <p className="stats-chart-title">By Status</p>
                  <Doughnut data={statusData} />
                </div>

                <div className="stats-chart-card">
                  <p className="stats-chart-title">By Priority</p>
                  <Bar data={priorityData} options={barOptions} />
                </div>

              </div>

              <div className="stats-summary">
                <div className="stats-summary-item">
                  <span className="stats-summary-value">{tasks.length}</span>
                  <span className="stats-summary-label">Total Tasks</span>
                </div>
                <div className="stats-summary-item">
                  <span className="stats-summary-value" style={{ color: '#2563eb' }}>
                    {tasks.length > 0
                      ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100)
                      : 0}%
                  </span>
                  <span className="stats-summary-label">Completion Rate</span>
                </div>
                <div className="stats-summary-item">
                  <span className="stats-summary-value" style={{ color: '#dc2626' }}>
                    {tasks.filter(t => t.priority === 'high').length}
                  </span>
                  <span className="stats-summary-label">High Priority</span>
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}