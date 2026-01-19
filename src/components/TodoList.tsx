
import React, { useState, useEffect } from 'react';
import { Check, Trash2, Plus, X } from 'lucide-react';
import { Todo, Language } from '../types';
import { getTodos, saveTodos } from '../services/chromeService';
import { getTranslation } from '../utils/i18n';

interface TodoListProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

const TodoList: React.FC<TodoListProps> = ({ isOpen, onClose, language }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  const persistTodos = (updatedTodos: Todo[]) => {
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const task: Todo = {
      id: Date.now().toString(),
      text: newTodo.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    persistTodos([...todos, task]);
    setNewTodo('');
  };

  const toggleTodo = (id: string) => {
    const updated = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    persistTodos(updated);
  };

  const deleteTodo = (id: string) => {
    const updated = todos.filter(t => t.id !== id);
    persistTodos(updated);
  };

  return (
    <div
      id="todo-list-container"
      className={`fixed top-0 right-0 h-full w-80 bg-gray-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out z-50 flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">{getTranslation(language, 'todo.title')}</h2>
        <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
          <X className="w-5 h-5 text-white/70" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {todos.length === 0 && (
          <div className="text-center text-white/30 mt-10">{getTranslation(language, 'todo.empty')}</div>
        )}
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`group flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all ${
              todo.completed ? 'opacity-50' : ''
            }`}
          >
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`w-5 h-5 rounded-full border border-white/30 flex items-center justify-center transition-colors ${
                todo.completed ? 'bg-green-500 border-green-500' : 'hover:border-white'
              }`}
            >
              {todo.completed && <Check className="w-3 h-3 text-white" />}
            </button>
            <span className={`flex-1 text-sm ${todo.completed ? 'line-through text-white/50' : 'text-white'}`}>
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 rounded text-white/50 hover:text-red-400 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={addTodo} className="p-4 border-t border-white/10 bg-white/5">
        <div className="relative">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder={getTranslation(language, 'todo.add')}
            className="w-full bg-black/20 border border-white/10 rounded-lg py-2 pl-3 pr-10 text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-black/40 transition-all"
          />
          <button
            type="submit"
            disabled={!newTodo.trim()}
            className="absolute right-1 top-1 p-1.5 bg-white/10 hover:bg-white/20 rounded disabled:opacity-0 transition-all text-white"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoList;
