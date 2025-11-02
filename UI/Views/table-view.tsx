"use client"

import { useState, useMemo } from "react"
import { format } from "date-fns"
import { Calendar, GitBranch, User, Building, Clock, Filter, FileText } from "lucide-react"
import { Button } from "@/UI/ui/button"
import { Input } from "@/UI/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/UI/ui/select"
import { Badge } from "@/UI/ui/badge"
import { Progress } from "@/UI/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/UI/ui/table"
import type { Task } from "@/types/kanban"
import { ColumnValues, PrioritiesFilter, UserMap, ProjectMap } from "../Components/mockTask"

interface TableViewProps {
  tasks: Task[]
  onTaskClick?: (task: Task) => void
  selectedOrg?: string
  onSelectedOrgChange?: (org: string) => void
}

export default function TableView({
  tasks,
  onTaskClick,
  selectedOrg,
  onSelectedOrgChange,
}: TableViewProps) {
  // State declarations first
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [assigneeFilter, setAssigneeFilter] = useState("all")
  const [projectFilter, setProjectFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  // Get all tasks from all columns
  const allTasks: Task[] = useMemo(() => tasks, [tasks])

  // Get unique values for filters
  const uniqueAssignees = useMemo(() => {
    const assignees = new Set(tasks.map((task) => UserMap[task.assignee_id]).filter(Boolean))
    return Array.from(assignees)
  }, [tasks])

  const uniquePriorities = useMemo(() => PrioritiesFilter, [])

  // Filter tasks based on search and filters
  const filteredTasks = useMemo(() => {
    return allTasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus =
        statusFilter === "all" || task.status.toLowerCase() === statusFilter.toLowerCase()

      const matchesAssignee =
        assigneeFilter === "all" ||
        UserMap[task.assignee_id]?.toLowerCase() === assigneeFilter.toLowerCase()

      const matchesProject =
        projectFilter === "all" ||
        ProjectMap[task.project_id]?.toLowerCase() === projectFilter.toLowerCase()

      const matchesPriority =
        priorityFilter === "all" || task.priority?.toLowerCase() === priorityFilter.toLowerCase()

      return matchesSearch && matchesStatus && matchesAssignee && matchesProject && matchesPriority
    })
  }, [allTasks, searchTerm, statusFilter, assigneeFilter, projectFilter, priorityFilter])

  const clearFilters = () => {
    setSearchTerm("")
    setStatusFilter("all")
    setAssigneeFilter("all")
    setProjectFilter("all")
    setPriorityFilter("all")
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "To Do":
        return "secondary"
      case "In Progress":
        return "default"
      case "Overdue":
        return "destructive"
      case "Completed":
        return "outline"
      default:
        return "secondary"
    }
  }

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case "critical":
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const getChecklistProgress = (checklist: Task["checklist"]) => {
    if (!checklist || checklist.length === 0) return 0
    const completed = checklist.filter((item) => item.completed).length
    return (completed / checklist.length) * 100
  }

  // ✅ JSX Return starts here
  return (
    <div className="space-y-6">
      {/* Top filter bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4 rounded-xl border shadow-sm">
        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">{filteredTasks.length}</span> of{" "}
          <span className="font-semibold text-foreground">{allTasks.length}</span> tasks
        </div>

        <div className="flex flex-wrap gap-4 items-center">

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-8 text-xs bg-background rounded-md w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {ColumnValues.map((column) => (
                <SelectItem key={column} value={column}>
                  {column}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Assignee Filter */}
          <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
            <SelectTrigger className="h-8 text-xs bg-background rounded-md w-32">
              <SelectValue placeholder="Assignee" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assignees</SelectItem>
              {uniqueAssignees.map((assignee) => (
                <SelectItem key={assignee} value={assignee}>
                  {assignee}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Priority Filter */}
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="h-8 text-xs bg-background rounded-md w-32">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              {uniquePriorities.map((priority) => (
                <SelectItem key={priority} value={priority}>
                  {priority}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Search Input */}
          <Input
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-8 text-xs bg-background border rounded-md w-40"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assignee</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Created By</TableHead>
              <TableHead>Repository</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredTasks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} className="h-32">
                  <div className="flex flex-col items-center justify-center text-center space-y-3">
                    <FileText className="h-12 w-12 text-muted-foreground/50" />
                    <div className="space-y-1">
                      <h3 className="font-medium text-foreground">No tasks found</h3>
                      <p className="text-sm text-muted-foreground">
                        {allTasks.length === 0
                          ? "No tasks have been created yet."
                          : "Try adjusting your search or filter criteria."}
                      </p>
                    </div>
                    {allTasks.length > 0 && (
                      <Button
                        variant="outline"
                        onClick={clearFilters}
                        size="sm"
                        className="gap-2 bg-transparent hover:bg-accent/50"
                      >
                        <Filter className="h-4 w-4" />
                        Clear All Filters
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredTasks.map((task) => {
                const progress = getChecklistProgress(task.checklist)
                return (
                  <TableRow
                    key={task.id}
                    className="cursor-pointer hover:bg-muted/30 dark:hover:bg-muted/50 transition"
                    onClick={() => onTaskClick?.(task)}
                  >
                    <TableCell className="max-w-xs">
                      <div className="space-y-1">
                        <div className="font-medium text-foreground line-clamp-1">{task.title}</div>
                        <div className="text-sm text-muted-foreground line-clamp-2">
                          {task.description || "No description"}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(task.status)} className="font-medium">
                        {task.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                          {UserMap[task.assignee_id] || "Unassigned"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                          {ProjectMap[task.project_id] || "No Project"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {task.priority ? (
                        <Badge
                          variant={getPriorityBadgeVariant(task.priority)}
                          className="font-medium"
                        >
                          {task.priority}
                        </Badge>
                      ) : (
                        <span className="text-sm text-muted-foreground">Not set</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">
                          {task.startDate
                            ? format(new Date(task.startDate), "MMM dd, yyyy")
                            : "Not set"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">
                          {task.endDate
                            ? format(new Date(task.endDate), "MMM dd, yyyy")
                            : "Not set"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Progress value={progress} className="h-2" />
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-medium">{task.creator_id}</span>
                    </TableCell>
                    <TableCell>
                      {task.gitRepository ? (
                        <div className="flex items-center gap-2">
                          <GitBranch className="h-4 w-4 text-muted-foreground" />
                          <a
                            href={task.gitRepository}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-primary hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Repository
                          </a>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">Not linked</span>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
