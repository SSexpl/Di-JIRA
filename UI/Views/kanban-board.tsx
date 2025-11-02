"use client"

import { useState, useEffect } from "react"
import { DragDropContext, type DropResult } from "@hello-pangea/dnd"
import { Filter } from "lucide-react"
import Column from "../Components/column"
import TableView from "./table-view"
import TimelineView from "./timeline-view"
import AddTaskPopup from "../Components/add-task-popup"
import { TaskDetailModal } from "../Components/task-detail-modal" // Import new TaskDetailModal component
import { ThemeToggle } from "../Components/theme-toggle"
import { Button } from "@/UI/ui/button"
import { Input } from "@/UI/ui/input"
import { Label } from "@/UI/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/UI/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/UI/ui/select"
import { useToast } from "@/hooks/use-toast"
import type { Task, Column as ColumnType, Rule } from "@/types/kanban"
import { generateId } from "@/lib/utils"
import { ColumnValues, mockTasks } from "@/UI/Components/mockTask"
import {ColumnsList} from  "@/UI/Components/mockTask"
import {ProjectMap} from  "@/UI/Components/mockTask"
import { set } from "date-fns"
export default function KanbanBoard() {
  const { toast } = useToast()
  const [columns, setColumns] = useState<ColumnType[]>([])
  const [newColumnTitle, setNewColumnTitle] = useState("")
  const [isAddingColumn, setIsAddingColumn] = useState(false)
  const [rules, setRules] = useState<Rule[]>([])
  const [activeTab, setActiveTab] = useState("board")
  const [projectFilter, setProjectFilter] = useState<string>("all")
  const [selectedOrg, setSelectedOrg] = useState<string>("none")
  const [selectedTask, setSelectedTask] = useState<Task | null>(null) // Keep for modal state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)//Add model open or not
  const [tasks,setTasks] = useState<Task[]>([])
  const [filteredTasks,setFilteredTasks]=useState<Task[]>([])
  const [filteredColumns,setFilteredColumns]=useState<ColumnType[]>([])
  
  //provides task belongs to which columns.
  const getTaskMap = (): { [key: string]: Task[] } => {

  console.log("added tasks" , tasks );
  // Filter tasks into buckets by status
  const todoTasks = tasks.filter((task) => task.status === "To Do")
  const inProgressTasks = tasks.filter((task) => task.status === "In Progress")
  const overdueTasks = tasks.filter((task) => task.status === "Overdue")
  const completedTasks = tasks.filter((task) => task.status === "Completed")
  const blockedTasks = tasks.filter((task) => task.status === "Blocked")
 
  return {
    "To Do": todoTasks,
    "In Progress": inProgressTasks,
    Overdue: overdueTasks,
    Completed: completedTasks,
    Blocked: blockedTasks
  }
}

useEffect (()=>  setTasks(mockTasks),[]);


//reloads the column alignment each time task list changes in any CRUD
  useEffect(() => {
    const TaskMap = getTaskMap()


    ColumnsList.map((column)=>column.tasks=TaskMap[column.title])
    setColumns(ColumnsList)
    setFilteredColumns(getFilteredColumns())
    setRules([
    {
       id: `rule-${generateId()}`,
       name: "Move overdue tasks to Overdue",
        condition: {
          type: "due-date",
          operator: "is-overdue",
        },
        action: {
          type: "move-to-column",
          targetColumnId: "column-3", // Overdue column
        },
        enabled: false,
      },
      {
        id: `rule-${generateId()}`,
        name: "Move completed tasks when all subtasks done",
        condition: {
          type: "subtasks-completed",
          operator: "all-completed",
        },
        action: {
          type: "move-to-column",
          targetColumnId: "column-4", // Completed column
        },
        enabled: false,
      },
    ])
  }, [tasks])


  const handleDragEnd = (result: DropResult) => {
  const { destination, source, draggableId } = result

  console.log("source : ",source )
  console.log("destination : ", destination);
  // If dropped outside or in same spot → do nothing
  if (
    !destination ||
    (destination.droppableId === source.droppableId &&
      destination.index === source.index)
  ) {
    return
  }

setTasks((prevTasks) => {
  // Find the dragged task
  const task = prevTasks.find((t) => t.id === draggableId)
  if (!task) return prevTasks

  // Update its status
  const updatedTask = { ...task, status: destination.droppableId }

  // Remove the old task and insert the updated one
  return prevTasks.map((t) => (t.id === draggableId ? updatedTask : t))
})

console.log("task List after Drag : " ,tasks);

  toast({
    title: "Task moved",
    description: `"${result.draggableId}" moved to ${destination.droppableId}`,
  })
}

  const addTask = (task: Task) => {
    
    //do db processing and then go for this .
    // Add the task to the existing tasks list
  setTasks((prevTasks) => [...prevTasks, task]);
   console.log("adding task ",task);
    toast({
      title: "Task created",
      description: `"${task.title}" added to ${task.status}`,
    })
  }

  const updateTask = (updatedTask: Task) => {

    //do db handling here.


    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== updatedTask.id));
    setTasks((prevTasks) => [...prevTasks,updatedTask])

    toast({
      title: "Task updated",
      description: `"${updatedTask.title}" has been updated`,
    })
  }

  const deleteTask = (taskId: string) => {
    //backend db operation will happen here ...
      //............
    //if success change rendering 
     //fetch the tasks from backend or get the id of the deleted one .
    
     setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId))

    //whenever tasks list changes we have to reload the columns
    // const newColumns = columns.map((column) => {
    //   return {
    //     ...column,
    //     tasks: column.tasks.filter((task) => task.id !== taskId),
    //   }
    // })
    // setColumns(newColumns)
    toast({
      title: "Task deleted",
      description: "The task has been deleted",
    })
  }

  const duplicateTask = (task: Task, columnId?: string) => {
    const duplicatedTask: Task = {
      ...JSON.parse(JSON.stringify(task)),
      id: `task-${generateId()}`,
      title: `${task.title} (Copy)`,
      createdAt: new Date().toISOString(),
    }

    const targetColumnId = columnId || columns.find((col) => col.tasks.some((t) => t.id === task.id))?.id

    if (targetColumnId) {
      addTask(duplicatedTask)
      toast({
        title: "Task duplicated",
        description: `"${duplicatedTask.title}" created`,
      })
    }
  }

  const addColumn = () => {
    if (!newColumnTitle.trim()) {
      toast({
        title: "Error",
        description: "Column title cannot be empty",
        variant: "destructive",
      })
      return
    }

    const newColumn: ColumnType = {
      id: `column-${generateId()}`,
      title: newColumnTitle,
      tasks: [],
    }

    setColumns([...columns, newColumn])
    setNewColumnTitle("")
    setIsAddingColumn(false)
    toast({
      title: "Column added",
      description: `"${newColumnTitle}" column has been added`,
    })
  }

  const updateColumn = (columnId: string, updates: Partial<ColumnType>) => {
    const newColumns = columns.map((column) => (column.id === columnId ? { ...column, ...updates } : column))
    setColumns(newColumns)
  }

  const deleteColumn = (columnId: string) => {
    const column = columns.find((col) => col.id === columnId)
    if (column && column.tasks.length > 0) {
      toast({
        title: "Cannot delete column",
        description: "Please move or delete all tasks in this column first",
        variant: "destructive",
      })
      return
    }

    setColumns(columns.filter((col) => col.id !== columnId))
    toast({
      title: "Column deleted",
      description: `"${column?.title}" column has been deleted`,
    })
  }

  const addRule = (rule: Rule) => {
    setRules([...rules, rule])
    toast({
      title: "Rule created",
      description: `"${rule.name}" has been added`,
    })
  }

  const updateRule = (ruleId: string, updates: Partial<Rule>) => {
    const newRules = rules.map((rule) => (rule.id === ruleId ? { ...rule, ...updates } : rule))
    setRules(newRules)
  }

  const deleteRule = (ruleId: string) => {
    setRules(rules.filter((rule) => rule.id !== ruleId))
    toast({
      title: "Rule deleted",
      description: "The automation rule has been deleted",
    })
  }

  const getUniqueProjects = () => {
    //this defines the entry in our project fi
   const projects = new Set<{}>()

Object.entries(ProjectMap).forEach(([id, name]) => {

  projects.add(name)        

})


console.log("project : ",projects);
    return Array.from(projects).sort()
  }

  //present the columns filtered.
 const getFilteredColumns = () => {
  if (projectFilter === "all") {
    return columns
  }


  return columns.map((column) => ({
    ...column,
    tasks: column.tasks.filter((task) => {
      console.log(projectFilter + " : " + task.project_id)
      return task.project_id === projectFilter // ✅ return is required
    }),
  }))
}

//to load filtered columns.
useEffect(() => {
  console.log("getFiltered:", getFilteredColumns()) // ✅ call the function
  setFilteredColumns(getFilteredColumns())
  setFilteredTasks(
    tasks.filter((task) => {
      if (projectFilter === "all") return true
      return task.project_id === projectFilter
    })
  )
}, [projectFilter]) 


  const renderBoardContent = () => {

    
    return (
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 h-full overflow-x-auto">
          {filteredColumns.map((column) => (
            <Column
              key={column.id}
              column={column}
              onUpdateColumn={updateColumn}
              onDuplicateTask={duplicateTask}
              onTaskClick={handleTaskClick}
            />
          ))}

        </div>
      </DragDropContext>
    )
  }

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task) // Set selected task for modal
    setIsTaskModalOpen(true) // Open modal
  }

  const handleCloseModal = () => {
    setSelectedTask(null) // Clear selected task
    setIsTaskModalOpen(false) // Close modal
  }

  const handleSaveTask = (updatedTask: Task) => {
    console.log("Update Task : ",updatedTask)
    updateTask(updatedTask) // Use existing updateTask function
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-gray-950">
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 p-4 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Kanban Board</h1>
          <div className="flex items-center gap-4">
            <AddTaskPopup columns={columns} onAddTask={addTask} />
            <div className="flex items-center gap-2">
              <Select value={selectedOrg} onValueChange={setSelectedOrg}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Organization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No org selected</SelectItem>
                  <SelectItem value="org-1">Org Alpha</SelectItem>
                  <SelectItem value="org-2">Org Beta</SelectItem>
                  <SelectItem value="org-3">Org Gamma</SelectItem>
                </SelectContent>
              </Select>
              <Select value={projectFilter} onValueChange={setProjectFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Projects</SelectItem>
                  {Object.entries(ProjectMap).map(([id, name]) => (
                    <SelectItem key={id} value={id}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            < ThemeToggle/>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="board">Board</TabsTrigger>
            <TabsTrigger value="table">Table</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="automation">Automation</TabsTrigger>
          </TabsList>

          <TabsContent value="board" className="mt-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                {/* ...other board controls... */}
              </div>
            </div>
            {selectedOrg === "none" ? (
              <div className="p-8 text-center text-gray-500">No org selected</div>
            ) : (
              renderBoardContent()
            )}
          </TabsContent>

          <TabsContent value="table" className="mt-4">
            <TableView
              tasks={filteredTasks}
              onTaskClick={handleTaskClick}
              selectedOrg={selectedOrg}
              onSelectedOrgChange={setSelectedOrg}
            /> {/* Pass handleTaskClick */}
          </TabsContent>

          <TabsContent value="timeline" className="mt-4">
            <TimelineView
              tasks={filteredTasks}
              onTaskUpdate={updateTask}
              onTaskDelete={deleteTask}
              onTaskDuplicate={duplicateTask}
              selectedOrg={selectedOrg}
              onSelectedOrgChange={setSelectedOrg}
            />
          </TabsContent>

          <TabsContent value="automation" className="mt-4">
            {/* Automation Rules component will be added here if needed in the future */}
          </TabsContent>
        </Tabs>
      </header>

      <TaskDetailModal
        task={selectedTask}
        isOpen={isTaskModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
      />
    </div>
  )
}
