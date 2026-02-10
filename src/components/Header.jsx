import React from 'react'
import { CheckSquare } from 'lucide-react'

function Header() {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-3">
        <CheckSquare className="w-8 h-8 text-blue-600" />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Simple Todo
        </h1>
      </div>
      <p className="mt-2 text-gray-600">
        간편하게 할일을 관리하세요
      </p>
    </header>
  )
}

export default Header