"use client"

import { useState, useEffect } from "react"
import { Button } from "@/UI/ui/button"
import { Input } from "@/UI/ui/input"
import { Textarea } from "@/UI/ui/textarea"
import { Label } from "@/UI/ui/label"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/UI/ui/select"
import { Checkbox } from "@/UI/ui/checkbox"
import { Badge } from "@/UI/ui/badge"
import {
  Calendar, User, GitBranch, X, KanbanSquare, Bookmark 
} from "lucide-react"
import { Target } from "lucide-react"
import { ScrollArea } from "@/UI/ui/scroll-area"
import { Settings } from "lucide-react"
import { format } from "date-fns"
import type { Item } from "@/types/schema"


interface TaskDetailModalProps {
  task: Item | null
  isOpen: boolean
  isEditable: boolean
  onClose: () => void
  onSave: (task: Item) => void
}

export function TaskDetailModal({ task, isOpen, isEditable, onClose, onSave }: TaskDetailModalProps) {
  const [editedTask, setEditedTask] = useState<Item | null>(null)
  const [hasChanges, setHasChanges] = useState(false)
  const [showAssigneeEditor, setShowAssigneeEditor] = useState(false)
  const [showProjectEditor, setShowProjectEditor] = useState(false)
  const[showLabelEditor,setShowLabelEditor]=useState(false)

  // 🏷️ Labels (from all your issues)
const allLabels = [
  { id: "LA_kwDOPLiA8s8AAAACFIRiIQ", name: "help wanted" },
  { id: "LA_kwDOPLiA8s8AAAACBUGFIX", name: "bug" },
  { id: "LA_kwDOPLiA8s8AAAACPRIORITY", name: "high priority" },
  { id: "LA_kwDOPLiA8s8AAAACFEAT", name: "enhancement" },
  { id: "LA_kwDOPLiA8s8AAAACDOCS", name: "documentation" }
]

// 👤 Assignees (all distinct contributors)
const allAssignees = [
  { id: "MDQ6VXNlcjcwOTY1NDcy", login: "JRS296" },
  { id: "U_kgDOCeP5gQ", login: "AbdulWahab938" },
  { id: "U_kgDOCvcle1", login: "ShivanshSahai" }
]

// 🧱 Projects (project boards from across org)
const allProjects = [
  { id: "PVT_kwDOCAJjG84BAg_U", title: "DataForge" },
  { id: "PVT_kwDOCAJjG84BEu1A", title: "Dijkstra Web" },
  { id: "PVT_kwDOCAJjG84BEy9x", title: "Resume and CV" },
  { id: "PVT_kwDOCAJjG84BEu1B", title: "Vclesn App" }
]

// 📦 Repositories (if you want to show repo filter later)
const allRepositories = [
  { id: "R_kgDOPLiA8g", nameWithOwner: "Dijkstra-Edu/Dataforge" },
  { id: "R_kgDOPLiA8r", nameWithOwner: "Dijkstra-Edu/RoomManager" },
  { id: "R_kgDOVclesn", nameWithOwner: "Dijkstra-Edu/Vclesn" }
]

// 🎯 Milestones (for milestone editing)
const allMilestones = [
  { id: "MI_kwDOPLiA8s4A0tLL", title: "Dijkstra Soft Launch - Dataforge (v1.0)" },
  { id: "MI_kwDOPLiA8s4A0tLM", title: "RoomManager v2.1" },
  { id: "MI_kwDOPLiA8s4A0vAB", title: "Vclesn 1.5 Release" }
]


  useEffect(() => {
    if (task) {
      setEditedTask({ ...task })
      setHasChanges(false)
    }
  }, [task])

  if (!isOpen || !task || !editedTask) return null

  const handleInputChange = (field: keyof Item, value: any) => {
    setEditedTask((prev) => (prev ? { ...prev, [field]: value } : null))
    setHasChanges(true)
  }

  const handleMultiSelectChange = (
  field: keyof Item,
  value: { id: string; name?: string; login?: string; title?: string }
) => {
  if (!editedTask) return

  const nodes = (editedTask[field] as any)?.nodes || []
  const exists = nodes.some((n: any) => n.id === value.id)

  const updatedNodes = exists
    ? nodes.filter((n: any) => n.id !== value.id)
    : [...nodes, value]

  setEditedTask((prev) =>
    prev ? { ...prev, [field]: { nodes: updatedNodes } } : null
  )
  setHasChanges(true)
}


  const handleSave = () => {
    if (editedTask) {
      onSave(editedTask)
      setHasChanges(false)
      onClose()
    }
  }

  const renderCheckboxList = (
  options: { id: string; name?: string; login?: string; title?: string }[],
  field: keyof Item
) => (
  <ScrollArea className="h-full w-full rounded-md border p-2">
    {options.map((opt) => {
      const label =
        opt.name || opt.login || opt.title || "Unnamed"
      const id = opt.id

      const selected =
  (editedTask[field] as any)?.nodes?.some((n: any) => {
    // For assignees, labels → id directly on node
    // For projectItems → id inside n.project
    const nodeId = n.id ?? n.project?.id;
    return nodeId === id;
  }) ?? false;


      return (<label
      key={id}
      className={`flex items-center gap-2 p-1.5 rounded-md transition-colors cursor-pointer 
        ${selected ? "bg-emerald-50" : "hover:bg-muted/30"}
      `}
    >
     <Checkbox
  checked={selected}
  onCheckedChange={() => handleMultiSelectChange(field, opt)}
  disabled={!isEditable}
  className={`
    h-4 w-4 rounded-full border-2 flex items-center justify-center transition-colors
    border-gray-300 bg-white
    data-[state=checked]:border-emerald-500 
    data-[state=checked]:bg-emerald-500 
    data-[state=checked]:text-white
  `}
/>

      <span
        className={`text-xs font-medium ${
          selected ? "text-emerald-700" : "text-foreground"
        }`}
      >
        {label}
      </span>
    </label>


      )
    })}
  </ScrollArea>
)


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-card text-foreground rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[97vh] overflow-hidden border">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold">Task Details</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-6">

          {/* Title */}
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={editedTask.title || ""}
              disabled={!isEditable}
              onChange={(e) => handleInputChange("title", e.target.value)}
              className="mt-1"
            />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={editedTask.body || ""}
              disabled={!isEditable}
              onChange={(e) => handleInputChange("body", e.target.value)}
              className="mt-1"
              rows={3}
            />
          </div>

          {/* Status + Dates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Status</Label>
              <Select
                value={editedTask.state || ""}
                onValueChange={(v) => handleInputChange("state", v)}
                disabled={!isEditable}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="OPEN">Open</SelectItem>
                  <SelectItem value="CLOSED">Closed</SelectItem>
                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Start Date</Label>
              <Input
                type="date"
                disabled={!isEditable}
                value={editedTask.startDate ? editedTask.startDate.split("T")[0] : ""}
                onChange={(e) => handleInputChange("startDate", e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label>Due Date</Label>
              <Input
                type="date"
                disabled={!isEditable}
                value={editedTask.endDate ? editedTask.endDate.split("T")[0] : ""}
                onChange={(e) => handleInputChange("endDate", e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          {/* Repository */}
          <div>
            <Label>Repository</Label>
            <div className="flex items-center gap-2 mt-1 p-2 border rounded-md bg-muted/30 opacity-70 cursor-not-allowed">
              <GitBranch className="h-4 w-4 text-indigo-500" />
              <span className="text-sm font-medium">
                {editedTask.repository?.nameWithOwner || "—"}
              </span>
            </div>
          </div>
        {/* Assignees */}
          <div>
            <Label className="flex items-center justify-between">
              <span>Assignees</span>
              {isEditable && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowAssigneeEditor((prev) => !prev)}
                  title="Edit Assignees"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              )}
            </Label>

            {isEditable && showAssigneeEditor ? (
              // Scrollable Checkbox List (Editor mode)
              renderCheckboxList(allAssignees, "assignees")
            ) : (
              // Default Badge view
              <div className="flex flex-wrap gap-2 mt-2">
                {editedTask.assignees?.nodes?.length ? (
                  editedTask.assignees.nodes.map((a) => (
                    <Badge key={a.id} variant="secondary">
                      <User className="h-3 w-3 mr-1" /> {a.login}
                    </Badge>
                  ))
                ) : (
                  <span className="text-sm text-muted-foreground">No assignees</span>
                )}
              </div>
            )}
          </div>


         

          {/* Projects */}
        <div>
            <Label className="flex items-center justify-between">
              <span>Project</span>
              {isEditable && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowProjectEditor((prev) => !prev)}
                  title="Edit Projects"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              )}
            </Label>

            {isEditable && showProjectEditor ? (
              // Scrollable Checkbox List (Editor mode)
              renderCheckboxList(allProjects, "projectItems")
            ) : ( <div className="flex flex-wrap gap-2 mt-2">
               {editedTask.projectItems?.nodes?.length > 0 ? editedTask.projectItems.nodes.map((p, i) => (
                 <Badge key={i} variant="outline" className="text-emerald-700 border-emerald-300"> <KanbanSquare className="h-3 w-3 mr-1" /> 
                 {p.project.title} </Badge> )) : <span className="text-sm text-muted-foreground">No projects</span>} 
                 </div> )}
          </div>

          {/* Labels */}
          <div>
            <Label className="flex items-center justify-between">
              <span>Labels</span>
              {isEditable && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowLabelEditor((prev) => !prev)}
                  title="Edit Projects"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              )}
            </Label>
             {isEditable && showLabelEditor ? (
              // Scrollable Checkbox List (Editor mode)
              renderCheckboxList(allLabels, "labels")
            ) : (
              <div className="flex flex-wrap gap-2 mt-2">
                {editedTask.labels?.nodes?.length > 0
                  ? editedTask.labels.nodes.map((l) => (
                      <Badge key={l.id} variant="secondary" className="bg-blue-100 text-blue-700">
                        {l.name}
                      </Badge>
                    ))
                  : <span className="text-sm text-muted-foreground">No labels</span>}
              </div>
            )}
          </div>
          <div>
            <Label>Milestones</Label>
            <div className="flex items-center gap-2 mt-1 p-2 border rounded-md bg-muted/30 opacity-70 cursor-not-allowed">
              <Target className="h-4 w-4 text-indigo-500" />
              <span className="text-sm font-medium">
                {editedTask.milestone?.title || "—"}
              </span>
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

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-muted/30">
          <div className="text-sm text-muted-foreground">
            {hasChanges && "You have unsaved changes"}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            {isEditable && hasChanges && (
              <Button onClick={handleSave}>Save Changes</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
