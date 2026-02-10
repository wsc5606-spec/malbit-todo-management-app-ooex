import React from 'react'
import Header from './components/Header'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import Stats from './components/Stats'
import useTodos from './hooks/useTodos'

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()

  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Header />
        <div className="mt-8 space-y-6">
          <TodoInput onAddTodo={addTodo} />
          <TodoList 
            todos={todos} 
            onToggleTodo={toggleTodo} 
            onDeleteTodo={deleteTodo} 
          />
          {totalCount > 0 && (
            <Stats 
              totalCount={totalCount} 
              completedCount={completedCount} 
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default App