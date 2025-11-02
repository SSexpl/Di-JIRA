"use client"

import { useState, useEffect } from "react"
import type { Task, ChecklistItem } from "@/types/kanban"
import { Button } from "@/UI/ui/button"
import { Input } from "@/UI/ui/input"
import { Textarea } from "@/UI/ui/textarea"
import { Label } from "@/UI/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/UI/ui/select"
import { Checkbox } from "@/UI/ui/checkbox"
import { Badge } from "@/UI/ui/badge"
import { Calendar, User, GitBranch, ExternalLink, Plus, Trash2, X } from "lucide-react"
import { format } from "date-fns"
import { ColumnValues, ProjectMap } from "./mockTask"
import { UserMap } from "./mockTask"
interface TaskDetailModalProps {
  task: Task | null
  isOpen: boolean
  onClose: () => void
  onSave: (task: Task) => void
}

export function TaskDetailModal({ task, isOpen, onClose, onSave }: TaskDetailModalProps) {
  const [editedTask, setEditedTask] = useState<Task | null>(null)
  const [hasChanges, setHasChanges] = useState(false)

  useEffect(() => {
    if (task) {
      setEditedTask({ ...task })
      setHasChanges(false)
    }
  }, [task])

  if (!isOpen || !task || !editedTask) return null

  const handleInputChange = (field: keyof Task, value: any) => {

    //console.log(field +" "+value);
    setEditedTask((prev) => (prev ? { ...prev, [field]: value } : null))

    console.log("prev after change : ",editedTask);
    setHasChanges(true)
  }

  const handleChecklistItemChange = (itemId: string, field: keyof ChecklistItem, value: any) => {
    setEditedTask((prev) => {
      if (!prev) return null
      const updatedChecklist = prev.checklist.map((item) => (item.id === itemId ? { ...item, [field]: value } : item))
      return { ...prev, checklist: updatedChecklist }
    })
    setHasChanges(true)
  }

  const addChecklistItem = () => {
    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      title: "",
      completed: false,
    }
    setEditedTask((prev) => (prev ? { ...prev, checklist: [...prev.checklist, newItem] } : null))
    setHasChanges(true)
  }

  const removeChecklistItem = (itemId: string) => {
    setEditedTask((prev) => {
      if (!prev) return null
      return { ...prev, checklist: prev.checklist.filter((item) => item.id !== itemId) }
    })
    setHasChanges(true)
  }

  const handleSave = () => {
    //this will be our edit functionality .
    if (editedTask) {
      onSave(editedTask)
      setHasChanges(false)
      onClose()
    }
  }

  const completedItems = editedTask.checklist.filter((item) => item.completed).length
  const totalItems = editedTask.checklist.length

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 m-1">
  {/* Backdrop */}
  <div
    className="absolute inset-0 bg-black/30 backdrop-blur-sm"
    onClick={onClose}
  />

  {/* Modal */}
  <div className="relative bg-card text-foreground rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[97vh] overflow-hidden border">
    {/* Header */}
    <div className="flex items-center justify-between p-6 border-b">
      <h2 className="text-lg font-semibold">Task Details</h2>
      <Button variant="ghost" size="icon" onClick={onClose}>
        <X className="h-5 w-5" />
      </Button>
    </div>

    {/* Content */}
    <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
      <div className="space-y-6">
        {/* Title */}
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={editedTask.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            className="mt-1"
          />
        </div>

        {/* Description */}
        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={editedTask.description || ""}
            onChange={(e) => handleInputChange("description", e.target.value)}
            className="mt-1"
            rows={3}
          />
        </div>

        {/* Status + Dates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="status">Status</Label>
            <Select
              value={editedTask.status}
              onValueChange={(v) => handleInputChange("status", v)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ColumnValues.map((col) => (
                  <SelectItem key={col} value={col}>
                    {col}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={editedTask.startDate ? editedTask.startDate.split("T")[0] : ""}
              onChange={(e) => handleInputChange("startDate", e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="endDate">Due Date</Label>
            <Input
              id="endDate"
              type="date"
              value={editedTask.endDate ? editedTask.endDate.split("T")[0] : ""}
              onChange={(e) => handleInputChange("endDate", e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        {/* Assignee + Creator */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
        <Label htmlFor="assignee">Assignee</Label>
        <div className="flex items-center gap-2 mt-1">
          <User className="h-4 w-4 text-muted-foreground" />
          <Select
            value={editedTask.assignee_id ?? ""}
            onValueChange={(value) => handleInputChange("assignee", value)}
          >
            <SelectTrigger id="assignee" className="w-full">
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
      </div>

          <div>
            <Label>Created By</Label>
            <div className="flex items-center gap-2 mt-1 p-2 rounded-md border bg-muted/30">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{editedTask.creator_id}</span>
            </div>
          </div>
        </div>

        {/* Git Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="gitRepository">Git Repository</Label>
            <div className="flex items-center gap-2 mt-1">
              <GitBranch className="h-4 w-4 text-muted-foreground" />
              <Input
                id="gitRepository"
                value={editedTask.gitRepository || ""}
                onChange={(e) => handleInputChange("gitRepository", e.target.value)}
                placeholder="e.g., owner/repo-name"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="gitIssueUrl">Git Issue URL</Label>
            <div className="flex items-center gap-2 mt-1">
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
              <Input
                id="gitIssueUrl"
                value={editedTask.gitIssueUrl || ""}
                onChange={(e) => handleInputChange("gitIssueUrl", e.target.value)}
                placeholder="https://github.com/..."
              />
            </div>
          </div>
        </div>



        {/* Project */}
       <div>
  <Label htmlFor="project">Project</Label>
       <Select
            value={editedTask.project_id ?? ""}
            onValueChange={(value) => handleInputChange("project", value)}
          >
            <SelectTrigger id="assignee" className="w-full">
              <SelectValue placeholder="Select Project" />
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


 {/* Priority */}
<div className="w-full">
  <Label htmlFor="priority">Priority</Label>
  <div className="flex items-center gap-2 mt-1 w-full">
    <span className="h-4 w-4 text-muted-foreground font-bold">⚡</span>
    <Select
      value={editedTask.priority || ""}
      onValueChange={(value) => handleInputChange("priority", value)}
    >
      <SelectTrigger id="priority" className="w-full">
        <SelectValue placeholder="Select priority" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="High">High</SelectItem>
        <SelectItem value="Medium">Medium</SelectItem>
        <SelectItem value="Low">Low</SelectItem>
      </SelectContent>
    </Select>
  </div>
</div>

  {/* Story Points */}
  <div>
    <Label htmlFor="storyPoints">Story Points</Label>
    <div className="flex items-center gap-2 mt-1">
      <span className="h-4 w-4 text-muted-foreground font-bold">📊</span>
      <Input
        id="storyPoints"
        type="number"
        value={editedTask.storyPoints || ""}
        onChange={(e) => handleInputChange("storyPoints", e.target.value)}
        placeholder="e.g., 3 / 5 / 8"
      />
    </div>
    </div>

        {/* Checklist */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <Label>Checklist</Label>
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {completedItems}/{totalItems} completed
              </Badge>
              <Button variant="outline" size="sm" onClick={addChecklistItem}>
                <Plus className="h-4 w-4 mr-1" />
                Add Item
              </Button>
            </div>
          </div>

          <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
  {editedTask.checklist.map((item) => (
    <div
      key={item.id}
      className="flex items-center gap-2 p-2 border rounded-md bg-muted/20"
    >
      <Checkbox
        checked={item.completed}
        onCheckedChange={(c) =>
          handleChecklistItemChange(item.id, "completed", c)
        }
        className="h-3.5 w-3" // 👈 smaller size
      />
      <Input
        value={item.title}
        onChange={(e) =>
          handleChecklistItemChange(item.id, "title", e.target.value)
        }
        className="flex-1"
        placeholder="Checklist item..."
      />
      <Button
  variant="ghost"
  size="icon"
  onClick={() => removeChecklistItem(item.id)}
  className="h-6 p-0"  // 👈 smaller size
>
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
            ))}

            {editedTask.checklist.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No checklist items yet. Click "Add Item" to get started.
              </p>
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="pt-4 border-t text-sm text-muted-foreground">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              Created: {format(new Date(editedTask.createdAt), "MMM d, yyyy")}
            </div>
            <div>ID: {editedTask.id}</div>
          </div>
        </div>
      </div>
    </div>

    {/* Footer */}
    <div className="flex items-center justify-between p-6 pb-8 border-t bg-muted/30">
      <div className="text-sm text-muted-foreground">
        {hasChanges && "You have unsaved changes"}
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        {hasChanges && <Button onClick={handleSave}>Save Changes</Button>}
      </div>
    </div>
  </div>
</div>

  )
}
