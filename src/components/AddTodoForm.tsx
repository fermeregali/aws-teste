import React, { useState } from 'react';

interface AddTodoFormProps {
  onAddTodo: (text: string) => void;
}

const AddTodoForm: React.FC<AddTodoFormProps> = ({ onAddTodo }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    if (text.trim()) {
      onAddTodo(text.trim());
      setText('');
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-input"
        placeholder="Digite uma nova tarefa..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoFocus
      />
      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={!text.trim()}
      >
        Adicionar
      </button>
    </form>
  );
};

export default AddTodoForm;
