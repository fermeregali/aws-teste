import React, { useState, useEffect } from 'react';
import { Todo } from '../types';
import TodoItem from './TodoItem';
import AddTodoForm from './AddTodoForm';
import TodoStats from './TodoStats';

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Dados mockados iniciais
  useEffect(() => {
    const mockTodos: Todo[] = [
      {
        id: '1',
        text: 'Configurar projeto React com TypeScript',
        completed: true,
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15')
      },
      {
        id: '2',
        text: 'Implementar autenticação Google OAuth',
        completed: true,
        createdAt: new Date('2024-01-16'),
        updatedAt: new Date('2024-01-16')
      },
      {
        id: '3',
        text: 'Criar componentes da lista de tarefas',
        completed: true,
        createdAt: new Date('2024-01-17'),
        updatedAt: new Date('2024-01-17')
      },
      {
        id: '4',
        text: 'Configurar deploy no AWS Amplify',
        completed: false,
        createdAt: new Date('2024-01-18'),
        updatedAt: new Date('2024-01-18')
      },
      {
        id: '5',
        text: 'Testar aplicação em produção',
        completed: false,
        createdAt: new Date('2024-01-19'),
        updatedAt: new Date('2024-01-19')
      },
      {
        id: '6',
        text: 'Adicionar funcionalidades extras',
        completed: false,
        createdAt: new Date('2024-01-20'),
        updatedAt: new Date('2024-01-20')
      }
    ];
    setTodos(mockTodos);
  }, []);

  const addTodo = (text: string): void => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string): void => {
    setTodos(prev => prev.map(todo => 
      todo.id === id 
        ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
        : todo
    ));
  };

  const deleteTodo = (id: string): void => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const editTodo = (id: string, newText: string): void => {
    setTodos(prev => prev.map(todo => 
      todo.id === id 
        ? { ...todo, text: newText, updatedAt: new Date() }
        : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  const stats = {
    total: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    active: todos.filter(todo => !todo.completed).length
  };

  return (
    <div className="container">
      <TodoStats stats={stats} />
      
      <div className="card">
        <AddTodoForm onAddTodo={addTodo} />
        
        <div style={{ marginBottom: '16px' }}>
          <button 
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('all')}
            style={{ marginRight: '8px' }}
          >
            Todas ({stats.total})
          </button>
          <button 
            className={`btn ${filter === 'active' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('active')}
            style={{ marginRight: '8px' }}
          >
            Ativas ({stats.active})
          </button>
          <button 
            className={`btn ${filter === 'completed' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('completed')}
          >
            Concluídas ({stats.completed})
          </button>
        </div>

        <div>
          {filteredTodos.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              {filter === 'all' && 'Nenhuma tarefa encontrada. Adicione uma nova tarefa!'}
              {filter === 'active' && 'Nenhuma tarefa ativa encontrada.'}
              {filter === 'completed' && 'Nenhuma tarefa concluída encontrada.'}
            </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoList;
