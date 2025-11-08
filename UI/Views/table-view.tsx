import { useState, useMemo } from "react"
import { ChevronDown, Clock, Calendar, User, Flag, GitBranch } from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/UI/ui/dropdown-menu"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/UI/ui/table"
import { format } from "date-fns"
import type { Item } from "@/types/schema"

export default function TaskTable({ tasks, onTaskClick }) {
  const [filters, setFilters] = useState({
    status: "",
    assignee: "",
    milestone: "",
    repository: "",
  })

  // ✅ Unique sets
  const uniqueAssignees = useMemo(() => {
    const assignees = new Set<string>()
    tasks.forEach((t) => t.assignees?.nodes?.forEach((a) => assignees.add(a.login)))
    return Array.from(assignees)
  }, [tasks])

  const uniqueStatus = useMemo(() => {
    const status = new Set<string>()
    tasks.forEach((t) => t.status && status.add(t.status))
    return Array.from(status)
  }, [tasks])

  const uniqueRepositories = useMemo(() => {
    const repos = new Set<string>()
    tasks.forEach((t) => t.repository?.nameWithOwner && repos.add(t.repository.nameWithOwner))
    return Array.from(repos)
  }, [tasks])

  const uniqueMilestones = useMemo(() => {
    const milestones = new Set<string>()
    tasks.forEach((t) => t.milestone?.title && milestones.add(t.milestone.title))
    return Array.from(milestones)
  }, [tasks])

  // ✅ Filtering
  const filteredTasks = useMemo(() => {
    return tasks.filter((task: Item) => {
      return (
        (!filters.status || task.status === filters.status) &&
        (!filters.assignee || task.assignees.nodes?.some((a) => a.login === filters.assignee)) &&
        (!filters.milestone || task.milestone?.title === filters.milestone) &&
        (!filters.repository || task.repository?.nameWithOwner === filters.repository)
      )
    })
  }, [tasks, filters])

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 shadow-md bg-white dark:bg-gray-950 transition-all text-xs">
      <Table className="text-xs leading-tight">
        {/* ---------- HEADER ---------- */}
        <TableHeader className="bg-gray-100 dark:bg-gray-900/70 sticky top-0 z-10 backdrop-blur-sm">
          <TableRow className="text-left text-[10px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
            <TableHead className="px-3 py-2">Title</TableHead>

            {/* STATUS */}
            <TableHead className="px-3 py-2">
              <div className="flex items-center gap-1">
                Status
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center text-gray-500 hover:text-gray-800">
                    <ChevronDown className="h-3 w-3" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="text-xs">
                    <DropdownMenuItem onClick={() => handleFilterChange("status", "")}>All</DropdownMenuItem>
                    {uniqueStatus.map((s) => (
                      <DropdownMenuItem key={s} onClick={() => handleFilterChange("status", s)}>
                        {s}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </TableHead>

            {/* ASSIGNEE */}
            <TableHead className="px-3 py-2">
              <div className="flex items-center gap-1">
                <User className="h-3 w-3 text-gray-500" />
                Assignee
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center text-gray-500 hover:text-gray-800">
                    <ChevronDown className="h-3 w-3" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="text-xs">
                    <DropdownMenuItem onClick={() => handleFilterChange("assignee", "")}>All</DropdownMenuItem>
                    {uniqueAssignees.map((a) => (
                      <DropdownMenuItem key={a} onClick={() => handleFilterChange("assignee", a)}>
                        {a}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </TableHead>

            {/* MILESTONE */}
            <TableHead className="px-3 py-2">
              <div className="flex items-center gap-1">
                <Flag className="h-3 w-3 text-gray-500" />
                Milestone
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center text-gray-500 hover:text-gray-800">
                    <ChevronDown className="h-3 w-3" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="text-xs">
                    <DropdownMenuItem onClick={() => handleFilterChange("milestone", "")}>All</DropdownMenuItem>
                    {uniqueMilestones.map((m) => (
                      <DropdownMenuItem key={m} onClick={() => handleFilterChange("milestone", m)}>
                        {m}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </TableHead>

            {/* REPOSITORY */}
            <TableHead className="px-3 py-2">
              <div className="flex items-center gap-1">
                <GitBranch className="h-3 w-3 text-gray-500" />
                Repository
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center text-gray-500 hover:text-gray-800">
                    <ChevronDown className="h-3 w-3" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="text-xs">
                    <DropdownMenuItem onClick={() => handleFilterChange("repository", "")}>All</DropdownMenuItem>
                    {uniqueRepositories.map((r) => (
                      <DropdownMenuItem key={r} onClick={() => handleFilterChange("repository", r)}>
                        {r}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </TableHead>

            <TableHead className="px-3 py-2">Start Date</TableHead>
            <TableHead className="px-3 py-2">Due Date</TableHead>
          </TableRow>
        </TableHeader>

        {/* ---------- BODY ---------- */}
        <TableBody>
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TableRow
                key={task.id}
                onClick={() => onTaskClick?.(task)}
                className="text-[12px] text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition cursor-pointer even:bg-gray-50/50 dark:even:bg-gray-900/40"
              >
                <TableCell className="px-2 py-2 font-medium">{task.title}</TableCell>

                <TableCell className="px-3 py-2">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium border transition-colors duration-150 ${
                      task.state === "OPEN"
                        ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                        : task.state === "CLOSED"
                        ? "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800"
                        : "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
                    }`}
                  >
                    {task.status ?? "—"}
                  </span>
                </TableCell>
                <TableCell className="px-3 py-2 truncate max-w-[120px]">
                  {task.assignees?.nodes?.map((a) => a.login).join(", ") || "—"}
                </TableCell>
                <TableCell className="px-3 py-2">{task.milestone?.title ?? "—"}</TableCell>
                <TableCell className="px-3 py-2">{task.repository?.nameWithOwner ?? "—"}</TableCell>
                <TableCell className="px-3 py-2 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" />
                    {task.startDate ? format(new Date(task.startDate), "MMM dd, yyyy") : "—"}
                  </div>
                </TableCell>
                <TableCell className="px-3 py-2 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    {task.endDate ? format(new Date(task.endDate), "MMM dd, yyyy") : "—"}
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8 text-gray-500 italic text-xs">
                No tasks found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
