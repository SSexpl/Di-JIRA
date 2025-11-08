"use client"

import type React from "react"
import { Calendar, Copy, User, GitBranch, Tag, Flag, CheckCircle, Target } from "lucide-react"
import { Button } from "@/UI/ui/button"
import type { Item } from "@/types/schema"
import { formatDate } from "@/lib/utils"
import { KanbanSquare } from "lucide-react"
interface TaskCardProps {
  task: Item
  onDuplicate: () => void
  onTaskClick?: (task: Item) => void
}

export default function TaskCard({ task, onDuplicate, onTaskClick }: TaskCardProps) {
  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDuplicate()
  }

  const handleTaskClick = () => {
    onTaskClick?.(task)
  }

  const projects = task.projectItems?.nodes || []
  const assignees = task.assignees?.nodes || []
  const labels = task.labels?.nodes || []
  const milestone = task.milestone
  const startDate = task.startDate
  const endDate = task.endDate
  const status = task.status
  const isOverdue = endDate && new Date(endDate) < new Date() && status !== "Completed"

  return (
    <div
      className="group relative mb-2 rounded-lg border border-gray-200 dark:border-gray-700 
                 bg-white dark:bg-gray-800 p-3 shadow-sm hover:shadow-md hover:border-gray-300 
                 dark:hover:border-gray-600 transition-all duration-200 cursor-pointer"
      onClick={handleTaskClick}
    >
      {/* Title & Duplicate button */}
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm leading-snug line-clamp-2">
          {task.title}
        </h4>
      </div>

      {/* Description (DraftIssue only) */}
      {task.__typename === "DraftIssue" && task.body && (
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">{task.body}</p>
      )}

      
     {/* Project & Repository */}
{(projects.length > 0 || task.repository) && (

  
<div
  className={`flex ${
    task.repository?.nameWithOwner?.length > 25
      ? "flex-col"
      : "flex-row items-center flex-wrap"
  } gap-2 mb-2 text-xs text-gray-600 dark:text-gray-300`}
>
  {/* Repository */}
  {task.repository && (
    <div className="flex items-center gap-1.5">
      <GitBranch className="h-3 w-3 text-indigo-500" />
      <span className="truncate">
        {task.repository.nameWithOwner ?? "No repository"}
      </span>
    </div>
  )}

  {/* Project */}
 {projects.length > 0 && (
  <div className="flex items-center gap-1.5">
    <KanbanSquare className="h-3 w-3 text-emerald-500" />
    <span className="truncate">
      {projects[0].project?.title
        ? projects[0].project.title.length > 6
          ? `${projects[0].project.title.slice(0, 6)}...`
          : projects[0].project.title
        : "Unassigned"}
      {projects.length > 1 && ` +${projects.length - 1}`}
    </span>
  </div>
)}

</div>
)}


      

      {/* Milestone */}
      {milestone && (
        <div className="flex items-center text-xs text-sky-600 dark:text-sky-300 mb-1.5">
          <Target className="h-3 w-3 mr-1" />
          {milestone.title}
        </div>
      )}

      {/* Footer: assignees & labels */}
      <div className="flex flex-wrap gap-1.5">
        {assignees.length > 0 && (
          <span className="flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 
                           dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800">
            <User className="h-3 w-3 mr-1" />
            {assignees.length === 1
              ? assignees[0].login
              : `${assignees[0].login} +${assignees.length - 1}`}
          </span>
        )}
        {labels.length > 0 && (
          <span className="flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full bg-pink-50 text-pink-600 border border-pink-100 
                           dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800">
            <Tag className="h-3 w-3 mr-1" />
            {labels.length === 1 ? labels[0].name : `${labels[0].name} +${labels.length - 1}`}
          </span>
        )}
      </div>
      {/* Dates and status */}
      <div className="flex flex-wrap gap-1.5 mt-2">
        {startDate && (
          <span className="flex items-center text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 
                           dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
            <Calendar className="h-3 w-3 mr-1" />
            {formatDate(startDate)}
          </span>
        )}
        {endDate && (
          <span
            className={`flex items-center text-[11px] px-2 py-0.5 rounded-full border
              ${
                isOverdue
                  ? "bg-red-50 text-red-600 border-red-100 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800"
                  : "bg-gray-50 text-gray-600 border-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600"
              }`}
          >
            <Calendar className="h-3 w-3 mr-1" />
            {formatDate(endDate)}
          </span>
        )}
        {/* {status && (
          <span
            className={`flex items-center text-[11px] px-2 py-0.5 rounded-full border
              ${
                status === "Completed"
                  ? "bg-green-50 text-green-600 border-green-100 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800"
                  : "bg-yellow-50 text-yellow-600 border-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800"
              }`}
          >
            <CheckCircle className="h-3 w-3 mr-1" />
            {status}
          </span>
        )} */}
      </div>
    </div>
  )
}
