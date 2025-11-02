"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Calendar, User, GitBranch, FolderOpen } from "lucide-react"
import { Button } from "@/UI/ui/button"
import { Input } from "@/UI/ui/input"
import { Label } from "@/UI/ui/label"
import { Textarea } from "@/UI/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/UI/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger  } from "@/UI/ui/dialog"
import type { Task, Column ,Project} from "@/types/kanban"
import { generateId } from "@/lib/utils"
import { ColumnValues } from "./mockTask"
import { ProjectMap } from "./mockTask"
import { setPriority } from "os"
import {UserMap} from "./mockTask"
interface AddTaskPopupProps {
  
  onAddTask: (task: Task) => void
}

export default function AddTaskPopup({onAddTask }: AddTaskPopupProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [selectedColumn, setSelectedColumn] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [assignee_id, setAssigneeId] = useState("")
  const [creator_id, setCreatorId] = useState("")
  const [gitIssueUrl, setGitIssueUrl] = useState("")
  const [gitRepository, setGitRepository] = useState("")
  const[projectId,setProjectId]=useState("")
const[priority,setPriority]=useState("")
const[storyPoints,setStoryPoints]=useState("")
  const resetForm = () => {
    setTitle("")
    setDescription("")
    setSelectedColumn("")
    setStartDate("")
    setEndDate("")
    setAssigneeId("")
    setCreatorId("")
    setGitIssueUrl("")
    setGitRepository("")
    setProjectId("")
setPriority("")
setStoryPoints("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !selectedColumn) {
      return
    }

    const newTask: Task = {
      id: `task-${generateId()}`,
      title: title.trim(),
      description: description.trim(),
      status: selectedColumn || "To Do",
      startDate: startDate || new Date().toISOString(),
      endDate: endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      checklist: [],
      creator_id: creator_id.trim() || "Unknown",
      assignee_id: assignee_id.trim(),
      gitIssueUrl: gitIssueUrl.trim(),
      gitRepository: gitRepository.trim(),
      project_id: projectId,
      customFields: [],
      createdAt: new Date().toISOString(),
      priority:priority,
      storyPoints:storyPoints
    }

    //this will call onAdd task which will store it in db.
    onAddTask(newTask)
    resetForm()
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="task-title">Task Title *</Label>
              <Input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
                required
              />
            </div>

            <div className="col-span-2">
              <Label htmlFor="task-description">Description</Label>
              <Textarea
                id="task-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter task description"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="task-column">Column *</Label>
              <Select value={selectedColumn} onValueChange={setSelectedColumn} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select column" />
                </SelectTrigger>
                <SelectContent>
                  {ColumnValues.map((column) => (
                    <SelectItem key={column} value={column}>
                      {column}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
            <Label htmlFor="task-column">Project *</Label>
              <Select value={projectId} onValueChange={setProjectId}>
                <SelectTrigger id="project">
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(ProjectMap).map(([id, name]) => (
                    <SelectItem key={id} value={id}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="start-date">
                <Calendar className="inline h-4 w-4 mr-1" />
                Start Date
              </Label>
              <Input id="start-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>

            <div>
              <Label htmlFor="end-date">
                <Calendar className="inline h-4 w-4 mr-1" />
                End Date
              </Label>
              <Input id="end-date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>

            <div>
              <Label htmlFor="created-by">
                <User className="inline h-4 w-4 mr-1" />
                Created By
              </Label>
              <Input
                id="created-by"
                value={creator_id}
                onChange={(e) => setCreatorId(e.target.value)}
                placeholder="Enter creator name"
              />
            </div>

           <div>
      <Label htmlFor="assignee">
        <User className="inline h-4 w-4 mr-1" />
        Assignee
      </Label>
      <Select value={assignee_id} onValueChange={setAssigneeId}>
        <SelectTrigger id="assignee">
          <SelectValue placeholder="Select assignee" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(UserMap).map(([id, name]) => (
            <SelectItem key={id} value={id}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>

            <div>
              <Label htmlFor="git-repository">
                <GitBranch className="inline h-4 w-4 mr-1" />
                Git Repository
              </Label>
              <Input
                id="git-repository"
                value={gitRepository}
                onChange={(e) => setGitRepository(e.target.value)}
                placeholder="https://github.com/user/repo"
              />
            </div>

            <div>
              <Label htmlFor="git-issue">
                <GitBranch className="inline h-4 w-4 mr-1" />
                Git Issue URL
              </Label>
              <Input
                id="git-issue"
                value={gitIssueUrl}
                onChange={(e) => setGitIssueUrl(e.target.value)}
                placeholder="https://github.com/user/repo/issues/123"
              />
            </div>

            {/* Priority Dropdown */}


    {/* Priority */}
    <div>
      <Label htmlFor="priority">
        <span className="inline h-4 w-4 mr-1">⚡</span>
        Priority
      </Label>
      <Select
  value={priority}
  onValueChange={(value) => setPriority(value)} // use the selected value here
>
  <SelectTrigger id="priority" className="w-full mt-1">
    <SelectValue placeholder="Select priority" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="High">High</SelectItem>
    <SelectItem value="Medium">Medium</SelectItem>
    <SelectItem value="Low">Low</SelectItem>
  </SelectContent>
</Select>
    </div>

    {/* Story Points */}
    <div>
      <Label htmlFor="storyPoints">
        <span className="inline h-4 w-4 mr-1">📊</span>
        Story Points
      </Label>
      <Input
        id="storyPoints"
        type="number"
        value={storyPoints}
        onChange={(e) =>setStoryPoints(e.target.value)}
        placeholder="e.g., 1, 2, 3, 5, 8"
      />
    </div>

            
</div>


          

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!title.trim() || !selectedColumn}>
              Create Task
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
