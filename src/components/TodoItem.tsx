'use client';

import { Todo } from '../types/todo';
import { useTodos } from '../contexts/TodoContext';
import Link from 'next/link';

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  const { toggleTodo, deleteTodo } = useTodos();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border p-4 transition-all ${
      todo.completed ? 'opacity-75 bg-gray-50' : ''
    }`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="mt-1 w-5 h-5 rounded border-gray-300 focus:ring-blue-500"
        />
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-semibold text-lg ${
              todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
            }`}>
              {todo.title}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(todo.priority)}`}>
              {todo.priority}
            </span>
          </div>
          
          {todo.description && (
            <p className={`text-gray-600 mb-2 ${
              todo.completed ? 'line-through' : ''
            }`}>
              {todo.description}
            </p>
          )}
          
          <div className="flex flex-wrap gap-3 text-xs text-gray-500">
            <span>Created: {formatDate(todo.createdAt)}</span>
            {todo.dueDate && (
              <span>Due: {formatDate(todo.dueDate)}</span>
            )}
            {todo.updatedAt > todo.createdAt && (
              <span>Updated: {formatDate(todo.updatedAt)}</span>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <Link
            href={`/edit/${todo.id}`}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Edit
          </Link>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}