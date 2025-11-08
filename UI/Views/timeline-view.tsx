"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/UI/ui/button"
import { Badge } from "@/UI/ui/badge"
import { Label } from "@/UI/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/UI/ui/select"
import { TaskDetailModal } from "../Components/task-detail-modal" // Import TaskDetailModal
import { ProjectMap } from "../Components/mockTask"
import type { Task } from "@/types/kanban"
import type { Item } from "@/types/schema"

interface TimelineViewProps {
  tasks: Item []
  onTaskUpdate: (task: Item) => void
  onTaskDelete: (taskId: string) => void
  onTaskDuplicate: (task: Item) => void
  selectedOrg?: string
  onSelectedOrgChange?: (org: string) => void
}

type TimelineView = "week" | "month"

export default function TimelineView({ tasks, onTaskUpdate, onTaskDelete, onTaskDuplicate, selectedOrg, onSelectedOrgChange }: TimelineViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewType, setViewType] = useState<TimelineView>("week")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [projectFilter, setProjectFilter] = useState<string>("all")
  const [visibleTasksCount, setVisibleTasksCount] = useState(10)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null) // Keep for modal state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false) // Add modal open state


  const allTasks = useMemo(() => {
  return tasks;
}, [tasks]);

  const dateRange = useMemo(() => {
    const dates: Date[] = []
    const start = new Date(currentDate)

    if (viewType === "week") {
      start.setDate(currentDate.getDate() - currentDate.getDay() + 1)
      for (let i = 0; i < 7; i++) {
        dates.push(new Date(start))
        start.setDate(start.getDate() + 1)
      }
    } else {
      start.setDate(1)
      const endOfMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0)

      while (start <= endOfMonth) {
        dates.push(new Date(start))
        start.setDate(start.getDate() + 1)
      }
    }

    return dates
  }, [currentDate, viewType])

  const tasksInRange = useMemo(() => {
    return allTasks.filter((task) => {
      if (!task.startDate || !task.endDate) return false

      const taskStart = new Date(task.startDate)
      const taskEnd = new Date(task.endDate)
      const rangeStart = dateRange[0]
      const rangeEnd = dateRange[dateRange.length - 1]

      return (taskStart <= rangeEnd && taskEnd >= rangeStart)
    })
  }, [allTasks, dateRange])

  const visibleTasks = useMemo(() => {
    return tasksInRange.slice(0, visibleTasksCount)
  }, [tasksInRange, visibleTasksCount])

  const handleLoadMore = () => {
    setVisibleTasksCount((prev) => prev + 5)
  }

  const navigatePrevious = () => {
    const newDate = new Date(currentDate)
    if (viewType === "week") {
      newDate.setDate(currentDate.getDate() - 7)
    } else {
      newDate.setMonth(currentDate.getMonth() - 1)
    }
    setCurrentDate(newDate)
  }

  const navigateNext = () => {
    const newDate = new Date(currentDate)
    if (viewType === "week") {
      newDate.setDate(currentDate.getDate() + 7)
    } else {
      newDate.setMonth(currentDate.getMonth() + 1)
    }
    setCurrentDate(newDate)
  }

  const navigateToday = () => {
    setCurrentDate(new Date())
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-destructive dark:bg-red-600"
      case "Medium":
        return "bg-yellow-500 dark:bg-yellow-600"
      case "Low":
        return "bg-green-500 dark:bg-green-600"
      default:
        return "bg-muted-foreground dark:bg-gray-600"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "To Do":
        return "bg-blue-500 dark:bg-blue-600"
      case "In Progress":
        return "bg-yellow-500 dark:bg-yellow-600"
      case "Overdue":
        return "bg-destructive dark:bg-red-600"
      case "Completed":
        return "bg-green-500 dark:bg-green-600"
      default:
        return "bg-muted-foreground dark:bg-gray-600"
    }
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date()
  }

  const formatDateRange = () => {
    if (viewType === "week") {
      const start = dateRange[0]
      const end = dateRange[dateRange.length - 1]
      return `${start.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${end.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
    } else {
      return currentDate.toLocaleDateString("en-US", { year: "numeric", month: "long" })
    }
  }

  const getTaskPosition = (task: Item) => {
    if (!task.startDate || !task.endDate) return { left: 0, width: 0 }

    const taskStart = new Date(task.startDate)
    const taskEnd = new Date(task.endDate)
    const rangeStart = dateRange[0]
    const rangeEnd = dateRange[dateRange.length - 1]

    const totalDays = Math.ceil((rangeEnd.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24)) + 1

    const startDiff = Math.max(0, Math.ceil((taskStart.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24)))
    const left = (startDiff / totalDays) * 100

    const endDiff = Math.min(
      totalDays - 1,
      Math.ceil((taskEnd.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24)),
    )
    const width = ((endDiff - startDiff + 1) / totalDays) * 100

    return { left, width: Math.max(width, 2) }
  }

  const handleTaskClick = (task: Item) => {
  //  setSelectedTask(task) // Set selected task for modal
   // setIsTaskModalOpen(true) // Open modal
   console.log("Task clicked to open model :", task);
  }

  const handleCloseModal = () => {
    // setSelectedTask(null) // Clear selected task
    // setIsTaskModalOpen(false) // Close modal
    console.log("Closing task modal");
  }

  const handleSaveTask = (updatedTask: Task) => {
    onTaskUpdate(updatedTask) // Use existing onTaskUpdate function
  }
const filteredTasks = useMemo(() => {
  return allTasks.filter((visibleTasks) => {
    return (
      statusFilter === "all" ||
      visibleTasks.status.toLowerCase() === statusFilter.toLowerCase()
    );
  });
}, [allTasks,visibleTasks, statusFilter]);


  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={navigatePrevious}>
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button variant="outline" size="sm" onClick={navigateToday}>
              Today
            </Button>

            <Button variant="outline" size="sm" onClick={navigateNext}>
              <ChevronRight className="h-4 w-4" />
            </Button>

            <div className="text-lg font-semibold ml-4">{formatDateRange()}</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <Select value={viewType} onValueChange={(value: TimelineView) => setViewType(value)}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="View" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="month">Month</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="To Do">To Do</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
             
          </div>
        </div>

        {(selectedOrg === "none") ? (
          <div className="p-8 text-center text-gray-500">No org selected</div>
        ) : (
        <div className="border rounded-lg overflow-hidden">
          <div className="grid bg-gray-50 dark:bg-gray-800 border-b" style={{ gridTemplateColumns: `200px 1fr` }}>
            <div className="p-3 border-r font-medium">Task</div>
            <div className="relative">
              <div className="grid h-12" style={{ gridTemplateColumns: `repeat(${dateRange.length}, 1fr)` }}>
                {dateRange.map((date, index) => (
                  <div
                    key={index}
                    className={`p-2 text-center border-r last:border-r-0 text-sm ${
                      isToday(date) ? "bg-primary/10 dark:bg-primary/20 font-bold text-primary" : ""
                    }`}
                  >
                    <div className="text-xs">{date.toLocaleDateString("en-US", { weekday: "short" })}</div>
                    <div>{date.getDate()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="min-h-96">
            {tasksInRange.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No tasks with start and due dates in the selected period
              </div>
            ) : (
              tasksInRange.map((task, index) => {
                const position = getTaskPosition(task)

                return (
                  <div
                    key={task.id}
                    className="grid border-b last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    style={{ gridTemplateColumns: `200px 1fr` }}
                  >
                    <div className="p-3 border-r">
                      <div className="font-medium text-sm truncate">{task.title}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className={`w-2 h-2 rounded-full`} />
                        <Badge variant="secondary" className="text-xs px-1 py-0">
                          {task.status}
                        </Badge>
                        {isOverdue(task.endDate!) && (
                          <Badge variant="destructive" className="text-xs px-1 py-0">
                            Overdue
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="relative h-16 p-2">
                      <div
                        className={`absolute top-2 h-8 rounded cursor-pointer hover:shadow-md transition-shadow ${getStatusColor(task.status)} opacity-80 hover:opacity-100`}
                        style={{
                          left: `${position.left}%`,
                          width: `${position.width}%`,
                        }}
                        onClick={() => handleTaskClick(task)}
                      >
                        <div className="p-2 text-white text-xs font-medium truncate h-full flex items-center max-w-[200px]" title={task.title}>
                              {task.title}
                        </div>

                      </div>

                      {(() => {
                        const today = new Date()
                        const rangeStart = dateRange[0]
                        const rangeEnd = dateRange[dateRange.length - 1]

                        if (today >= rangeStart && today <= rangeEnd) {
                          const totalDays =
                            Math.ceil((rangeEnd.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24)) + 1
                          const todayDiff = Math.ceil((today.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24))
                          const todayPosition = (todayDiff / totalDays) * 100

                          return (
                            <div
                              className="absolute top-0 bottom-0 w-0.5 bg-destructive dark:bg-red-500 z-10"
                              style={{ left: `${todayPosition}%` }}
                            />
                          )
                        }
                        return null
                      })()}
                    </div>
                  </div>
                )
              })
            )}
          </div>

          <div className="border-t bg-gray-50 dark:bg-gray-800 p-4">
            <div className="text-center space-y-3">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Showing {visibleTasks.length} of {tasksInRange.length} tasks in the selected period
              </div>
              {tasksInRange.length > visibleTasksCount && (
                <Button
                  variant="outline"
                  onClick={handleLoadMore}
                  className="w-full sm:w-auto bg-white dark:bg-gray-700 border-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  Load More Tasks ({Math.min(5, tasksInRange.length - visibleTasksCount)} more)
                </Button>
              )}
            </div>
          </div>
        </div>
        )}
      </div>

      {/* <TaskDetailModal
        task={selectedTask}
        isOpen={isTaskModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
      /> */}
    </>
  )
}
