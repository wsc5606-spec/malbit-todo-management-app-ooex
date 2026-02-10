import React from 'react'
import { BarChart3, CheckCircle2 } from 'lucide-react'

function Stats({ totalCount, completedCount }) {
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <BarChart3 size={20} className="text-blue-600" />
        진행 상황
      </h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">전체 할일</span>
          <span className="font-semibold text-gray-900">{totalCount}개</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 flex items-center gap-1">
            <CheckCircle2 size={16} className="text-green-500" />
            완료된 할일
          </span>
          <span className="font-semibold text-green-600">{completedCount}개</span>
        </div>
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">진행률</span>
            <span className="text-sm font-semibold text-gray-900">
              {Math.round(progressPercentage)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stats