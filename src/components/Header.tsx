import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <header className="header">
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>
        📝 Minhas Tarefas
      </h1>
      
      <div className="user-info">
        <img 
          src={user.picture} 
          alt={user.name}
          className="user-avatar"
        />
        <div>
          <div className="user-name">{user.name}</div>
          <div style={{ fontSize: '14px', color: '#666' }}>{user.email}</div>
        </div>
        <button 
          className="btn btn-secondary"
          onClick={logout}
          style={{ marginLeft: '16px' }}
        >
          Sair
        </button>
      </div>
    </header>
  );
};

export default Header;
