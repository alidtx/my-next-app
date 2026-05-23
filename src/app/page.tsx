'use client';

import { useState } from 'react';

import { useTodos } from '../contexts/TodoContext';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';

export default function Home() {
  const { todos, addTodo } = useTodos();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Todo App</h1>
          <p className="text-gray-600">Stay organized and productive</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Add New Todo</h2>
            <TodoForm onSubmit={addTodo} />
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Your Todos</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 rounded ${
                    filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200'
                  }`}
                >
                  All ({stats.total})
                </button>
                <button
                  onClick={() => setFilter('active')}
                  className={`px-3 py-1 rounded ${
                    filter === 'active' ? 'bg-blue-500 text-white' : 'bg-gray-200'
                  }`}
                >
                  Active ({stats.active})
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`px-3 py-1 rounded ${
                    filter === 'completed' ? 'bg-blue-500 text-white' : 'bg-gray-200'
                  }`}
                >
                  Completed ({stats.completed})
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {filteredTodos.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  No todos found. Create your first todo!
                </p>
              ) : (
                filteredTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}