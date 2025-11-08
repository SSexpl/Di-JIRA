"use client"

import { useState, useEffect } from "react"
import { DragDropContext, type DropResult } from "@hello-pangea/dnd"
import { Filter } from "lucide-react"
import Column from "../Components/column"
import TableView from "./table-view"
import TimelineView from "./timeline-view"
import AddTaskPopup from "../Components/add-task-popup"
import { TaskDetailModal } from "../Components/task-detail-modal"
import { ThemeToggle } from "../Components/theme-toggle"
import { Button } from "@/UI/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/UI/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/UI/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import type { Task, Column as ColumnType, Rule } from "@/types/kanban"
import { generateId } from "@/lib/utils"
import { ColumnsList, ProjectMap } from "@/UI/Components/mockTask"
import {mockGithubItems} from "../Components/mockTask"
import type { Item } from "@/types/schema"
export default function KanbanBoard() {
  const { toast } = useToast()
  const [columns, setColumns] = useState<ColumnType[]>([])
  const [tasks, setTasks] = useState<Item[]>([])
  const [filteredTasks, setFilteredTasks] = useState<Item[]>([])
  const [filteredColumns, setFilteredColumns] = useState<ColumnType[]>([])
  const [projectFilter, setProjectFilter] = useState<string>("none")
  const [selectedOrg, setSelectedOrg] = useState<string>("none")
  //
  const [selectedTask, setSelectedTask] = useState<Item | null>(null)
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("board")
  const [userRole, setUserRole] = useState<string>("editor") // Possible roles: admin, editor, viewer


  useEffect(() => {
    // Replace with your GraphQL API response mapping
    setTasks(mockGithubItems)
  }, [selectedOrg])

  // Group tasks by their status field
  const getTaskMap = (): { [key: string]: Item[] } => {
    const taskMap: { [key: string]: Item[] } = {
      "To Do": [],
      "In Progress": [],
      "Overdue": [],
      "Completed": [],
      "Blocked": [],
    }
    console.log("All tasks:", tasks)

    tasks.forEach((task) => {
      const status = task.status || "To Do"
      if (!taskMap[status]) taskMap[status] = []
      taskMap[status].push(task)
    })
 console.log("Task Map:", taskMap);
    return taskMap
   
  }

  useEffect(() => {
    const taskMap = getTaskMap()
    const updatedColumns = ColumnsList.map((column) => ({
      ...column,
      tasks: taskMap[column.title] || [],
    }))
    
    setColumns(updatedColumns)
    
  }, [tasks,selectedOrg])

  useEffect(() => {
    setFilteredColumns(getFilteredColumns())
    }, [columns])

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result
    if (!destination || destination.droppableId === source.droppableId) return

    setTasks((prev) =>
      prev.map((t) =>
        t.id === draggableId ? { ...t, status: destination.droppableId } : t
      )
    )

    console.log("Task moved:", draggableId, "to", destination.droppableId);
    toast({
      title: "Task moved",
      description: `Moved to ${destination.droppableId}`,
    })
  }

  const getFilteredColumns = () => {
  if (projectFilter === "all") return columns;

  return columns.map((col) => ({
    ...col,
    tasks: col.tasks.filter((t) =>
      t.projectItems?.nodes?.some((p) => p.project?.id === projectFilter)
    ),
  }));
};


  useEffect(() => {
    
    setFilteredTasks(
  tasks.filter(
    (t) =>
      projectFilter === "all" ||
      t.projectItems?.nodes?.some((p) => p.project?.id === projectFilter)
  ));

     setFilteredColumns(getFilteredColumns())

  }, [projectFilter, tasks])

  const handleTaskClick = (task: Item) => {
    console.log("Task clicked:", task);
    setSelectedTask(task)
    setIsTaskModalOpen(true)
  }   

  const handleCloseModal = () => {
    setSelectedTask(null)
    setIsTaskModalOpen(false)
  }

  const handleSaveTask = (updatedTask: Item) => {
    //setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)))
    console.log("handleSaveTask called with:", updatedTask);
    toast({
      title: "Task updated",
      description: `"${updatedTask.title}" updated successfully`,
    })
  }
  
const duplicateTask = (task: Item, columnId?: string) => {
  console.log("duplicateTask called for task:", task, "in column:", columnId);
    // const duplicatedTask: Task = {
    //   ...JSON.parse(JSON.stringify(task)),
    //   id: `task-${generateId()}`,
    //   title: `${task.title} (Copy)`,
    //   createdAt: new Date().toISOString(),
    // }

    // const targetColumnId = columnId || columns.find((col) => col.tasks.some((t) => t.id === task.id))?.id

    // if (targetColumnId) {
    //   addTask(duplicatedTask)
    //   toast({
    //     title: "Task duplicated",
    //     description: `"${duplicatedTask.title}" created`,
    //   })
    // }
  }
   const updateColumn = (columnId: string, updates: Partial<ColumnType>) => {

     const newColumns = columns.map((column) => (column.id === columnId ? { ...column, ...updates } : column))
     setColumns(newColumns)
     setFilteredColumns(getFilteredColumns())
  }
 const updateTask = (updatedTask: Item) => {

  console.log("updateTask called for task:", updatedTask);
    // //do db handling here.


    // setTasks((prevTasks) => prevTasks.filter((task) => task.id !== updatedTask.id));
    // setTasks((prevTasks) => [...prevTasks,updatedTask])

    // toast({
    //   title: "Task updated",
    //   description: `"${updatedTask.title}" has been updated`,
    // })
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


  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-gray-950">
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 p-4 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Kanban Board</h1>
          <div className="flex items-center gap-4">
            <Select value={selectedOrg} onValueChange={setSelectedOrg}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Organization" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No org selected</SelectItem>
                <SelectItem value="org-1">Org Alpha</SelectItem>
                <SelectItem value="org-2">Org Beta</SelectItem>
              </SelectContent>
            </Select>
            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Project Selected</SelectItem>
                {Object.entries(ProjectMap).map(([id, name]) => (
                  <SelectItem key={id} value={id}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <ThemeToggle />
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="board">Board</TabsTrigger>
            <TabsTrigger value="table">Table</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

        <TabsContent value="board" className="mt-4">
            {(!selectedOrg || selectedOrg === "none") ? (
              <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
                Please select an organization
              </div>
            ) : (!projectFilter || projectFilter === "none") ? (
              <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
                Please select a project
              </div>
            ) : (   
              <DragDropContext onDragEnd={handleDragEnd}>
                <div className="flex gap-4 h-full overflow-x-auto">
                  {filteredColumns.map((col) => (
                    <Column
                      key={col.id}
                      column={col}
                      onUpdateColumn={updateColumn}
                      onDuplicateTask={duplicateTask}
                      onTaskClick={handleTaskClick}
                      isNotDraggable={userRole !== "editor"}
                    />
                  ))}
                </div>
              </DragDropContext>
              
            )
            }
        </TabsContent>



          <TabsContent value="table" className="mt-4">
             {(!selectedOrg || selectedOrg === "none") ? (
              <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
                Please select an organization
              </div>
            ) : (!projectFilter || projectFilter === "none") ? (
              <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
                Please select a project
              </div>
            ) : (   
            <TableView tasks={filteredTasks} onTaskClick={handleTaskClick} />)}
          </TabsContent>

           <TabsContent value="timeline" className="mt-4">
             {(!selectedOrg || selectedOrg === "none") ? (
              <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
                Please select an organization
              </div>
            ) : (!projectFilter || projectFilter === "none") ? (
              <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
                Please select a project
              </div>
            ) : (   
            <TimelineView
              tasks={filteredTasks}
              onTaskUpdate={updateTask}
              onTaskDelete={deleteTask}
              onTaskDuplicate={duplicateTask}
              selectedOrg={selectedOrg}
              onSelectedOrgChange={setSelectedOrg}
            />)}
          </TabsContent>
            
        </Tabs>
      </header>

      <TaskDetailModal
        task={selectedTask}
        isOpen={isTaskModalOpen}
        onClose={handleCloseModal}
        isEditable={userRole === "admin" || userRole === "editor"}
        onSave={handleSaveTask}
      />
    </div>
  )
}
