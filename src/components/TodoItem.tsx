import React, { useState } from 'react';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = (): void => {
    if (isEditing) {
      if (editText.trim()) {
        onEdit(todo.id, editText.trim());
      }
      setIsEditing(false);
    } else {
      setEditText(todo.text);
      setIsEditing(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      
      <div className="todo-text" style={{ flex: 1 }}>
        {isEditing ? (
          <input
            type="text"
            className="form-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleEdit}
            autoFocus
            style={{ margin: 0 }}
          />
        ) : (
          <div>
            <div style={{ fontSize: '16px', marginBottom: '4px' }}>
              {todo.text}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              Criada em: {formatDate(todo.createdAt)}
              {todo.updatedAt.getTime() !== todo.createdAt.getTime() && (
                <span> • Atualizada em: {formatDate(todo.updatedAt)}</span>
              )}
            </div>
          </div>
        )}
      </div>
      
      <div className="todo-actions">
        {!isEditing && (
          <>
            <button
              className="btn btn-success"
              onClick={handleEdit}
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              Editar
            </button>
            <button
              className="btn btn-danger"
              onClick={() => onDelete(todo.id)}
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              Excluir
            </button>
          </>
        )}
        {isEditing && (
          <button
            className="btn btn-primary"
            onClick={handleEdit}
            style={{ fontSize: '12px', padding: '6px 12px' }}
          >
            Salvar
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
