import React from 'react'
import { X, Check } from 'lucide-react'

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="group bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(todo.id)}
          className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
            todo.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          {todo.completed && <Check size={16} className="text-white" />}
        </button>
        <span
          className={`flex-1 text-gray-900 font-medium transition-all ${
            todo.completed ? 'text-gray-400 line-through' : ''
          }`}
        >
          {todo.text}
        </span>
        <button
          onClick={() => onDelete(todo.id)}
          className="flex-shrink-0 p-1 text-red-500 opacity-0 group-hover:opacity-100 hover:bg-red-50 rounded transition-all"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  )
}

export default TodoItem