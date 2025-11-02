"use client"

import type React from "react"

import { Calendar, CheckSquare, Copy, User, GitBranch } from "lucide-react"
import { Button } from "@/UI/ui/button"
import type { Task } from "@/types/kanban"
import { formatDate } from "@/lib/utils"
import {UserMap ,ProjectMap} from "./mockTask"
interface TaskCardProps {
  task: Task
  onDuplicate: () => void
  onTaskClick?: (task: Task) => void // Added onTaskClick prop
}

export default function TaskCard({ task, onDuplicate, onTaskClick }: TaskCardProps) {
  const completedChecklistItems = task.checklist.filter((item) => item.completed).length
  const totalChecklistItems = task.checklist.length

  const isOverdue = task.endDate && new Date(task.endDate) < new Date() && task.status !== "Completed"

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDuplicate()
  }

  const handleTaskClick = () => {
    onTaskClick?.(task)
  }

  return (
   <div
  className="group relative mb-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 
             p-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
  onClick={handleTaskClick}
>
  {/* Title + Actions */}
  <div className="flex justify-between items-start">
    <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm leading-tight mb-2">
      {task.title}
    </h4>
    <Button
      variant="ghost"
      size="icon"
      className="h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
      onClick={handleDuplicate}
      title="Duplicate task"
    >
      <Copy className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
    </Button>
  </div>

  {/* Description */}
  {task.description && (
    <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
      {task.description}
    </p>
  )}

  {/* Meta info chips */}
  <div className="flex flex-wrap gap-2">
    {/* Due date */}
    {task.endDate && (
      <span
        className={`flex items-center text-xs font-medium px-2.5 py-1 rounded-full 
          ${isOverdue 
            ? "bg-red-50 text-red-600 border border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800" 
            : "bg-gray-50 text-gray-600 border border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600"}`}
      >
        <Calendar className="h-3.5 w-3.5 mr-1" />
        {formatDate(task.endDate)}
      </span>
    )}

    {/* Assignee */}
    {UserMap[task.assignee_id] && (
      <span className="flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200 
                       dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800">
        <User className="h-3.5 w-3.5 mr-1" />
        {UserMap[task.assignee_id].length > 12 ? UserMap[task.assignee_id].substring(0, 12) + "…" :UserMap[task.assignee_id]}
      </span>
    )}

    {/* Project */}
    {ProjectMap[task.project_id] && (
      <span className="flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 
                       dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800">
        <GitBranch className="h-3.5 w-3.5 mr-1" />
      {ProjectMap[task.project_id] .length > 14 
  ? ProjectMap[task.project_id].substring(0, 14) + "…" 
  : ProjectMap[task.project_id]}
      </span>
    )}

    {/* Checklist */}
    {totalChecklistItems > 0 && (
      <span className="flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-gray-50 text-gray-600 border border-gray-200 
                       dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600">
        <CheckSquare className="h-3.5 w-3.5 mr-1" />
        {completedChecklistItems}/{totalChecklistItems}
      </span>
    )}

    {/* Custom Fields */}
    {task.priority && (
          <div
            
            className="text-xs font-medium px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 border border-purple-200 
                       dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800"
          >
           {task.priority}
          </div>
        
    )}
    {task.storyPoints && (
          <div
            
            className="text-xs font-medium px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 border border-purple-200 
                       dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800"
          >
           {task.storyPoints}
          </div>
        
    )}
  </div>
</div>

  )
}
