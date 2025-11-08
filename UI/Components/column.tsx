"use client"

import { useState, useEffect, useRef } from "react"
import { Droppable, Draggable } from "@hello-pangea/dnd"
import { MoreHorizontal, Trash2, Palette } from "lucide-react"
import TaskCard from "./task-card"
import { Button } from "@/UI/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/UI/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/UI/ui/popover"
import type { Task, Column as ColumnType } from "@/types/kanban"
import type { Item } from "@/types/schema"
// Add predefined colors with dark mode variants
const COLUMN_COLORS = [
  { name: "Default", value: "bg-white dark:bg-gray-800" },
  { name: "Blue", value: "bg-blue-50 dark:bg-blue-900/30" },
  { name: "Green", value: "bg-green-50 dark:bg-green-900/30" },
  { name: "Yellow", value: "bg-yellow-50 dark:bg-yellow-900/30" },
  { name: "Purple", value: "bg-purple-50 dark:bg-purple-900/30" },
  { name: "Pink", value: "bg-pink-50 dark:bg-pink-900/30" },
  { name: "Orange", value: "bg-orange-50 dark:bg-orange-900/30" },
  { name: "Cyan", value: "bg-cyan-50 dark:bg-cyan-900/30" },
]

interface ColumnProps {
  column: ColumnType
  onUpdateColumn: (columnId: string, updates: Partial<ColumnType>) => void
  onDuplicateTask: (task: Item, columnId: string) => void
  onTaskClick?: (task: Item) => void // Added onTaskClick prop
  isNotDraggable?: boolean // New prop to control drag behavior
}

export default function Column({
  column,
  onUpdateColumn,
  onDuplicateTask,
  onTaskClick,
  isNotDraggable
}: ColumnProps) {
  const [visibleTasksCount, setVisibleTasksCount] = useState(10)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

useEffect(() => {
  if (!column.tasks || column.tasks.length === 0) return // No tasks, skip scroll

  const handleScroll = () => {
    const container = scrollContainerRef.current
    if (!container) return

    const { scrollTop, scrollHeight, clientHeight } = container
    const scrollPercentage = (scrollTop + clientHeight) / scrollHeight

    // Load more when scrolled 80% down
    if (scrollPercentage > 0.8 && visibleTasksCount < column.tasks.length) {
      setVisibleTasksCount((prev) => Math.min(prev + 5, column.tasks.length))
    }
  }

  const container = scrollContainerRef.current
  if (container) {
    container.addEventListener("scroll", handleScroll)
    return () => container.removeEventListener("scroll", handleScroll)
  }
}, [visibleTasksCount, column.tasks])

useEffect(() => {
  if (!column.tasks || column.tasks.length === 0) {
    setVisibleTasksCount(0)
  } else {
    setVisibleTasksCount(Math.min(10, column.tasks.length))
  }
}, [column.tasks])

const handleColorChange = (color: string) => {
  onUpdateColumn(column.id, { color })
}

const handleLoadMore = () => {
  if (!column.tasks || column.tasks.length === 0) return
  setVisibleTasksCount((prev) => Math.min(prev + 5, column.tasks.length))
}

const visibleTasks = column.tasks?.slice(0, visibleTasksCount) || []
const hasMoreTasks = column.tasks ? visibleTasksCount < column.tasks.length : false

// Get header color class or default to white/dark gray
const headerColorClass = column.color || "bg-white dark:bg-gray-800"

  return (
    <>
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: hsl(var(--muted-foreground) / 0.3);
          border-radius: 2px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background-color: hsl(var(--muted-foreground) / 0.5);
        }
        .dark .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: hsl(var(--muted-foreground) / 0.4);
        }
        .dark .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background-color: hsl(var(--muted-foreground) / 0.6);
        }
      `}</style>
      <div className="shrink-0 w-72 flex flex-col bg-gray-50 dark:bg-gray-900 rounded-md shadow-sm">
        <div className={`p-3 flex justify-between items-center border-b rounded-t-md ${headerColorClass}`}>
          <h3 className="font-medium text-sm text-gray-700 dark:text-gray-200 flex items-center">
            {column.title}
            <span className="ml-2 text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">
  {column.tasks?.length || 0}
</span>
          </h3>
          <div className="flex">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Palette className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64 dark:bg-gray-800 dark:border-gray-700">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm dark:text-gray-200">Column Color</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {COLUMN_COLORS.map((color) => (
                      <button
                        key={color.value}
                        className={`h-8 w-full rounded-md ${color.value} border dark:border-gray-700 hover:opacity-80 transition-opacity`}
                        onClick={() => handleColorChange(color.value)}
                        aria-label={`Set column color to ${color.name}`}
                      />
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <Droppable droppableId={column.id}>
  {(provided) => (
    <div
      ref={(el) => {
        provided.innerRef(el)
        scrollContainerRef.current = el
      }}
      {...provided.droppableProps}
      className="flex-1 p-2 overflow-y-auto max-h-96 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent"
      style={{
        scrollbarWidth: "thin",
        scrollbarColor: "hsl(var(--muted-foreground) / 0.3) transparent",
      }}
    >
      {column.tasks?.length === 0 ? (
        <div className="flex items-center justify-center h-full text-sm text-gray-400 dark:text-gray-500 p-6">
          No tasks in this column
        </div>
      ) : (
        visibleTasks.map((task) => {
          const originalIndex = column.tasks.findIndex((t) => t.id === task.id)
          return (
            <Draggable key={task.id} draggableId={task.id} index={originalIndex} isDragDisabled={isNotDraggable}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                >
                  <TaskCard
                    task={task}
                    onDuplicate={() => onDuplicateTask(task, column.id)}
                    onTaskClick={onTaskClick}
                  />
                </div>
              )}
            </Draggable>
          )
        })
      )}

      {hasMoreTasks && column.tasks.length > 0 && (
        <div className="text-center py-3 space-y-2">
          <div className="text-xs text-gray-400 dark:text-gray-500">
            Showing {visibleTasksCount} of {column.tasks.length} tasks
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLoadMore}
            className="text-xs h-7 px-3 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-600"
          >
            Load More ({Math.min(5, column.tasks.length - visibleTasksCount)} more)
          </Button>
        </div>
      )}

      {provided.placeholder}
    </div>
  )}
</Droppable>
      </div>
    </>
  )
}
