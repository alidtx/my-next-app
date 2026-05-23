'use client';

import { useParams, useRouter } from 'next/navigation';
import { useTodos } from '../../../contexts/TodoContext';
import TodoForm from '../../../components/TodoForm';
import { useEffect, useState } from 'react';
import { Todo } from '../../../types/todo';

export default function EditTodoPage() {
  const { id } = useParams();
  const router = useRouter();
  const { getTodo, updateTodo } = useTodos();
  const [todo, setTodo] = useState<Todo | null>(null);

  useEffect(() => {
    const foundTodo = getTodo(id as string);
    if (!foundTodo) {
      router.push('/');
    } else {
      setTodo(foundTodo);
    }
  }, [id, getTodo, router]);

  const handleUpdate = (todoData: any) => {
    if (todo) {
      updateTodo(todo.id, todoData);
      router.push('/');
    }
  };

  if (!todo) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold mb-4">Edit Todo</h1>
          <TodoForm
            onSubmit={handleUpdate}
            initialData={{
              title: todo.title,
              description: todo.description,
              completed: todo.completed,
              priority: todo.priority,
              dueDate: todo.dueDate,
            }}
          />
          <button
            onClick={() => router.push('/')}
            className="mt-4 text-gray-600 hover:text-gray-800"
          >
            ← Back to Todos
          </button>
        </div>
      </div>
    </div>
  );
}