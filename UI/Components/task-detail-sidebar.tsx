"use client"

import { useState } from "react"
import { X, Calendar, Trash2, Plus, CheckSquare, Square, Edit, Copy, GitBranch, User, Users } from "lucide-react"
import { Button } from "@/UI/ui/button"
import { Input } from "@/UI/ui/input"
import { Textarea } from "@/UI/ui/textarea"
import { Separator } from "@/UI/ui/separator"
import { Popover, PopoverContent, PopoverTrigger } from "@/UI/ui/popover"
import { Calendar as CalendarComponent } from "@/UI/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/UI/ui/select"
import type { Task, Column, ChecklistItem, CustomField } from "@/types/kanban"
import { formatDate, generateId } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/UI/ui/alert-dialog"

interface TaskDetailSidebarProps {
  task: Task
  onClose: () => void
  onUpdate: (task: Task) => void
  onDelete: (taskId: string) => void
  onDuplicate: (task: Task) => void
  columns: Column[]
}

export default function TaskDetailSidebar({
  task,
  onClose,
  onUpdate,
  onDelete,
  onDuplicate,
  columns,
}: TaskDetailSidebarProps) {
  const [editedTask, setEditedTask] = useState<Task>({ ...task })
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [isEditingDescription, setIsEditingDescription] = useState(false)
  const [newChecklistTitle, setNewChecklistTitle] = useState("")
  const [isAddingChecklistItem, setIsAddingChecklistItem] = useState(false)
  const [newCustomFieldName, setNewCustomFieldName] = useState("")
  const [newCustomFieldValue, setNewCustomFieldValue] = useState("")
  const [isAddingCustomField, setIsAddingCustomField] = useState(false)

  const handleTitleSave = () => {
    if (editedTask.title.trim()) {
      onUpdate(editedTask)
      setIsEditingTitle(false)
    }
  }

  const handleDescriptionSave = () => {
    onUpdate(editedTask)
    setIsEditingDescription(false)
  }

  const handleStatusChange = (status: string) => {
    const updatedTask = { ...editedTask, status }
    setEditedTask(updatedTask)
    onUpdate(updatedTask)
  }

  const handleStartDateChange = (date: Date | undefined) => {
    const updatedTask = {
      ...editedTask,
      startDate: date ? date.toISOString() : null,
    }
    setEditedTask(updatedTask)
    onUpdate(updatedTask)
  }

  const handleEndDateChange = (date: Date | undefined) => {
    const updatedTask = {
      ...editedTask,
      endDate: date ? date.toISOString() : null,
    }
    setEditedTask(updatedTask)
    onUpdate(updatedTask)
  }

  const toggleChecklistItem = (itemId: string) => {
    const updatedChecklist = editedTask.checklist.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item,
    )

    const updatedTask = { ...editedTask, checklist: updatedChecklist }
    setEditedTask(updatedTask)
    onUpdate(updatedTask)
  }

  const addChecklistItem = () => {
    if (!newChecklistTitle.trim()) return

    const newItem: ChecklistItem = {
      id: `checklist-${generateId()}`,
      title: newChecklistTitle,
      completed: false,
    }

    const updatedTask = {
      ...editedTask,
      checklist: [...editedTask.checklist, newItem],
    }

    setEditedTask(updatedTask)
    onUpdate(updatedTask)
    setNewChecklistTitle("")
    setIsAddingChecklistItem(false)
  }

  const deleteChecklistItem = (itemId: string) => {
    const updatedChecklist = editedTask.checklist.filter((item) => item.id !== itemId)

    const updatedTask = { ...editedTask, checklist: updatedChecklist }
    setEditedTask(updatedTask)
    onUpdate(updatedTask)
  }

  const addCustomField = () => {
    if (!newCustomFieldName.trim()) return

    const newField: CustomField = {
      id: `field-${generateId()}`,
      name: newCustomFieldName,
      value: newCustomFieldValue,
    }

    const updatedTask = {
      ...editedTask,
      customFields: [...editedTask.customFields, newField],
    }

    setEditedTask(updatedTask)
    onUpdate(updatedTask)
    setNewCustomFieldName("")
    setNewCustomFieldValue("")
    setIsAddingCustomField(false)
  }

  const updateCustomField = (fieldId: string, value: string) => {
    const updatedFields = editedTask.customFields.map((field) => (field.id === fieldId ? { ...field, value } : field))

    const updatedTask = { ...editedTask, customFields: updatedFields }
    setEditedTask(updatedTask)
    onUpdate(updatedTask)
  }

  const deleteCustomField = (fieldId: string) => {
    const updatedFields = editedTask.customFields.filter((field) => field.id !== fieldId)

    const updatedTask = { ...editedTask, customFields: updatedFields }
    setEditedTask(updatedTask)
    onUpdate(updatedTask)
  }

  const handleDeleteTask = () => {
    onDelete(task.id)
  }

  const handleDuplicateTask = () => {
    onDuplicate(task)
  }

  const openGitHubIssuePopup = () => {
    if (editedTask.gitIssueUrl) {
      window.open(
        editedTask.gitIssueUrl,
        "github-issue",
        "width=1200,height=800,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no",
      )
    }
  }

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white dark:bg-gray-800 shadow-lg border-l dark:border-gray-700 z-50 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
        <h2 className="text-lg font-semibold dark:text-gray-200">Task Details</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-6">
          {/* Title */}
          <div>
            {isEditingTitle ? (
              <div className="space-y-2">
                <Input
                  value={editedTask.title}
                  onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                  className="text-lg font-medium dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleTitleSave}>
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsEditingTitle(false)}
                    className="dark:border-gray-600 dark:text-gray-200"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-medium dark:text-gray-200">{editedTask.title}</h3>
                <Button variant="ghost" size="icon" onClick={() => setIsEditingTitle(true)}>
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Status */}
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Status</label>
            <Select value={editedTask.status} onValueChange={handleStatusChange}>
              <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                {columns.map((column) => (
                  <SelectItem key={column.id} value={column.title}>
                    {column.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Project, Created By, Assignee */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Project</label>
              <Input
                value={editedTask.project_id}
                onChange={(e) => setEditedTask({ ...editedTask, project_id: e.target.value })}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1 flex items-center">
                <User className="h-4 w-4 mr-1" />
                Created By
              </label>
              <Input
                value={editedTask.creator_id}
                onChange={(e) => setEditedTask({ ...editedTask, creator_id: e.target.value })}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1 flex items-center">
                <Users className="h-4 w-4 mr-1" />
                Assignee
              </label>
              <Input
                value={editedTask.assignee_id}
                onChange={(e) => setEditedTask({ ...editedTask, assignee_id: e.target.value })}
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>
          </div>

          {/* Start Date and End Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Start Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 bg-transparent"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {editedTask.startDate ? formatDate(editedTask.startDate) : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 dark:bg-gray-800 dark:border-gray-700" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={editedTask.startDate ? new Date(editedTask.startDate) : undefined}
                    onSelect={handleStartDateChange}
                    initialFocus
                    className="dark:bg-gray-800"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">End Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 bg-transparent"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {editedTask.endDate ? formatDate(editedTask.endDate) : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 dark:bg-gray-800 dark:border-gray-700" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={editedTask.endDate ? new Date(editedTask.endDate) : undefined}
                    onSelect={handleEndDateChange}
                    initialFocus
                    className="dark:bg-gray-800"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Git Repository and Git Issue URL */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1 flex items-center">
                <GitBranch className="h-4 w-4 mr-1" />
                Git Repository
              </label>
              <Input
                value={editedTask.gitRepository || ""}
                onChange={(e) => setEditedTask({ ...editedTask, gitRepository: e.target.value })}
                placeholder="https://github.com/user/repo"
                className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1 flex items-center">
                <GitBranch className="h-4 w-4 mr-1" />
                Git Issue URL
              </label>
              <div className="flex gap-2">
                <Input
                  value={editedTask.gitIssueUrl || ""}
                  onChange={(e) => setEditedTask({ ...editedTask, gitIssueUrl: e.target.value })}
                  placeholder="https://github.com/user/repo/issues/123"
                  className="flex-1 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
                {editedTask.gitIssueUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={openGitHubIssuePopup}
                    className="dark:border-gray-600 dark:text-gray-200 bg-transparent"
                    title="Open GitHub issue in popup"
                  >
                    <GitBranch className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
              {!isEditingDescription && (
                <Button variant="ghost" size="sm" onClick={() => setIsEditingDescription(true)}>
                  <Edit className="h-3 w-3 mr-1" /> Edit
                </Button>
              )}
            </div>

            {isEditingDescription ? (
              <div className="space-y-2">
                <Textarea
                  value={editedTask.description || ""}
                  onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                  placeholder="Add a description..."
                  rows={4}
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleDescriptionSave}>
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsEditingDescription(false)}
                    className="dark:border-gray-600 dark:text-gray-200"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 p-3 rounded-md min-h-[60px]">
                {editedTask.description || "No description provided."}
              </div>
            )}
          </div>

          <Separator className="dark:bg-gray-700" />

          {/* Checklist */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Checklist</h4>
              <Button variant="ghost" size="sm" onClick={() => setIsAddingChecklistItem(true)}>
                <Plus className="h-3 w-3 mr-1" /> Add
              </Button>
            </div>

            {isAddingChecklistItem && (
              <div className="mb-3 space-y-2">
                <Input
                  value={newChecklistTitle}
                  onChange={(e) => setNewChecklistTitle(e.target.value)}
                  placeholder="Checklist item"
                  className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={addChecklistItem}>
                    Add
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsAddingChecklistItem(false)}
                    className="dark:border-gray-600 dark:text-gray-200"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {editedTask.checklist.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">No checklist items yet.</p>
              ) : (
                editedTask.checklist.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 p-2 rounded-md"
                  >
                    <div className="flex items-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 mr-2"
                        onClick={() => toggleChecklistItem(item.id)}
                      >
                        {item.completed ? (
                          <CheckSquare className="h-4 w-4 text-blue-500" />
                        ) : (
                          <Square className="h-4 w-4" />
                        )}
                      </Button>
                      <span
                        className={`text-sm ${item.completed ? "line-through text-gray-500 dark:text-gray-400" : "dark:text-gray-200"}`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-gray-400 hover:text-red-500 dark:hover:text-red-400"
                      onClick={() => deleteChecklistItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>

          <Separator className="dark:bg-gray-700" />

          {/* Custom Fields */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Custom Fields</h4>
              <Button variant="ghost" size="sm" onClick={() => setIsAddingCustomField(true)}>
                <Plus className="h-3 w-3 mr-1" /> Add
              </Button>
            </div>

            {isAddingCustomField && (
              <div className="mb-3 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    value={newCustomFieldName}
                    onChange={(e) => setNewCustomFieldName(e.target.value)}
                    placeholder="Field name"
                    className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                  />
                  <Input
                    value={newCustomFieldValue}
                    onChange={(e) => setNewCustomFieldValue(e.target.value)}
                    placeholder="Field value"
                    className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                  />
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={addCustomField}>
                    Add
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsAddingCustomField(false)}
                    className="dark:border-gray-600 dark:text-gray-200"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {editedTask.customFields.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">No custom fields yet.</p>
              ) : (
                editedTask.customFields.map((field) => (
                  <div
                    key={field.id}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 p-2 rounded-md"
                  >
                    <div className="grid grid-cols-2 gap-2 flex-1 mr-2">
                      <div className="text-sm font-medium dark:text-gray-200">{field.name}:</div>
                      <Input
                        value={field.value || ""}
                        onChange={(e) => updateCustomField(field.id, e.target.value)}
                        className="h-7 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-gray-400 hover:text-red-500 dark:hover:text-red-400"
                      onClick={() => deleteCustomField(field.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t dark:border-gray-700 flex gap-2">
        <Button
          variant="outline"
          className="flex-1 dark:border-gray-600 dark:text-gray-200 bg-transparent"
          onClick={handleDuplicateTask}
        >
          <Copy className="h-4 w-4 mr-2" /> Duplicate
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="flex-1">
              <Trash2 className="h-4 w-4 mr-2" /> Delete Task
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="dark:bg-gray-800 dark:border-gray-700">
            <AlertDialogHeader>
              <AlertDialogTitle className="dark:text-gray-200">Are you sure?</AlertDialogTitle>
              <AlertDialogDescription className="dark:text-gray-400">
                This action cannot be undone. This will permanently delete the task and all its checklist items.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteTask}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}
