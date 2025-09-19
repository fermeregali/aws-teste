import React from 'react';

interface TodoStatsProps {
  stats: {
    total: number;
    completed: number;
    active: number;
  };
}

const TodoStats: React.FC<TodoStatsProps> = ({ stats }) => {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="stats">
      <div className="stat-item">
        <div className="stat-number">{stats.total}</div>
        <div className="stat-label">Total</div>
      </div>
      <div className="stat-item">
        <div className="stat-number" style={{ color: '#28a745' }}>{stats.active}</div>
        <div className="stat-label">Ativas</div>
      </div>
      <div className="stat-item">
        <div className="stat-number" style={{ color: '#6c757d' }}>{stats.completed}</div>
        <div className="stat-label">Concluídas</div>
      </div>
      <div className="stat-item">
        <div className="stat-number" style={{ color: '#17a2b8' }}>{completionRate}%</div>
        <div className="stat-label">Taxa de Conclusão</div>
      </div>
    </div>
  );
};

export default TodoStats;
