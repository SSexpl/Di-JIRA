import type { Item } from "./schema"

export interface Task {
  id: string
  title: string
  description?: string
  status: string
  startDate: string | null
  endDate: string | null
  checklist: ChecklistItem[]
  creator_id: string
  assignee_id: string
  gitIssueUrl?: string
  gitRepository?: string
  project_id : string
  priority:string
  storyPoints :string
  customFields: CustomField[]
  createdAt: string
}

export interface ChecklistItem {
  id: string
  title: string
  completed: boolean
}

export interface CustomField {
  id: string
  name: string
  value: string
}

export interface Column {
  id: string
  title: string
  tasks: Item[]
  color?: string
}

// Add new Rule interfaces for automation
export interface Rule {
  id: string
  name: string
  condition: RuleCondition
  action: RuleAction
  enabled: boolean
}

export interface RuleCondition {
  type: "due-date" | "subtasks-completed" | "custom-field"
  field?: string
  operator:
    | "equals"
    | "not-equals"
    | "contains"
    | "greater-than"
    | "less-than"
    | "is-empty"
    | "is-not-empty"
    | "is-overdue"
    | "all-completed"
  value?: string
}

export interface RuleAction {
  type: "move-to-column"
  targetColumnId: string
}

export interface Project {
id:string,
name:string
}

export interface Assignee {
  id: string,
  name: string 
}
