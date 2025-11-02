// src/data/mockTasks.ts
import { Task } from "@/types/kanban"
import {Column} from "@/types/kanban"

function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

function createDate(daysFromNow: number): string {
  const date = new Date()
  date.setDate(date.getDate() + daysFromNow)
  return date.toISOString()
}

export const mockTasks: Task[] = [
  {
  id: `task-${generateId()}`,
  title: "Research competitor products",
  description: "Analyze top 5 competitor products and create a comparison report",
  status: "To Do",
  startDate: createDate(1),
  endDate: createDate(5),
  checklist: [
    { id: `checklist-${generateId()}`, title: "Identify top competitors", completed: false },
    { id: `checklist-${generateId()}`, title: "Create comparison criteria", completed: false },
    { id: `checklist-${generateId()}`, title: "Gather product information", completed: false },
  ],
  creator_id: "John Doe",
  assignee_id: "a1b2c3d4-5678-90ab-cdef-000000000111",
  gitIssueUrl: "https://github.com/company/project/issues/123",
  gitRepository: "https://github.com/company/project",
  project_id:"c5e1c01b-4c58-47a2-9d3f-2e91c7e0f5b7",
 
  priority: "High",
  storyPoints: "8",
  customFields: [
    { id: `field-${generateId()}`, name: "Priority", value: "High" },
    { id: `field-${generateId()}`, name: "Estimated Hours", value: "8" },
  ],
  createdAt: createDate(-2),
},
{
  id: `task-${generateId()}`,
  title: "Implement authentication flow",
  description: "Create login, registration, and password reset functionality",
  status: "In Progress",
  startDate: createDate(-3),
  endDate: createDate(2),
  checklist: [
    { id: `checklist-${generateId()}`, title: "Design authentication screens", completed: true },
    { id: `checklist-${generateId()}`, title: "Implement login functionality", completed: true },
    { id: `checklist-${generateId()}`, title: "Implement registration", completed: false },
    { id: `checklist-${generateId()}`, title: "Implement password reset", completed: false },
  ],
  creator_id: "Sarah Wilson",
  assignee_id: "b2c3d4e5-6789-01bc-def0-000000000222",
  gitIssueUrl: "https://github.com/company/auth-service/issues/45",
  gitRepository: "https://github.com/company/auth-service",
  project_id: "2a6a7e38-0f4f-4b94-bd9a-bf3f8f27c1f1",

  priority: "High",
  storyPoints: "8",
  customFields: [
    { id: `field-${generateId()}`, name: "Priority", value: "High" },
    { id: `field-${generateId()}`, name: "Story Points", value: "8" },
  ],
  createdAt: createDate(-5),
},
{
  id: `task-${generateId()}`,
  title: "Fix payment integration",
  description: "Resolve issues with the Stripe payment integration",
  status: "Overdue",
  startDate: createDate(-5),
  endDate: createDate(-1),
  checklist: [
    { id: `checklist-${generateId()}`, title: "Investigate error logs", completed: true },
    { id: `checklist-${generateId()}`, title: "Contact Stripe support", completed: true },
    { id: `checklist-${generateId()}`, title: "Update API integration", completed: false },
  ],
  creator_id: "Tom Anderson",
  assignee_id: "id3",
  gitIssueUrl: "https://github.com/company/payments/issues/12",
  gitRepository: "https://github.com/company/payments",
  project_id:"7e4eaf4c-6d8e-4a43-b510-7d72888c1f79",
  
  priority: "Critical",
  storyPoints: "5", // example value, since it was missing
  customFields: [
    { id: `field-${generateId()}`, name: "Priority", value: "Critical" },
    { id: `field-${generateId()}`, name: "Blocker", value: "Waiting for API documentation" },
  ],
  createdAt: createDate(-7),
},
{
  id: `task-${generateId()}`,
  title: "Create project proposal",
  description: "Draft and finalize the project proposal document",
  status: "Completed",
  startDate: createDate(-10),
  endDate: createDate(-5),
  checklist: [
    { id: `checklist-${generateId()}`, title: "Research market needs", completed: true },
    { id: `checklist-${generateId()}`, title: "Define project scope", completed: true },
    { id: `checklist-${generateId()}`, title: "Create budget estimate", completed: true },
  ],
  creator_id: "Jennifer White",
  assignee_id: "id4",
  gitIssueUrl: "https://github.com/company/planning/issues/5",
  gitRepository: "https://github.com/company/planning",
  project_id: "f0f6b6db-3a14-4f20-a2f4-6d54c1cb90a2",
    

  priority: "High",
  storyPoints: "3", // example value, since only Estimated Hours existed
  customFields: [
    { id: `field-${generateId()}`, name: "Priority", value: "High" },
    { id: `field-${generateId()}`, name: "Completed On", value: createDate(-6).split("T")[0] },
  ],
  createdAt: createDate(-10),
}
,
]


//this list would be needed for the usage of filters to be populated .
//why not have it as a map

export const ProjectMap: Record<string, string> = {
  "c5e1c01b-4c58-47a2-9d3f-2e91c7e0f5b7": "Product Research",
  "2a6a7e38-0f4f-4b94-bd9a-bf3f8f27c1f1": "Authentication System",
  "7e4eaf4c-6d8e-4a43-b510-7d72888c1f79": "Payment System",
  "f0f6b6db-3a14-4f20-a2f4-6d54c1cb90a2": "Project Planning"
}




export const ColumnsList: Column[] = [
      {
        id: "To Do",
        title: "To Do",
        tasks: [],
        color: "bg-blue-150 dark:bg-blue-900/30",
      },
      {
        id: "In Progress",
        title: "In Progress",
        tasks: [],
        color: "bg-yellow-150 dark:bg-yellow-900/30",
      },
       {
        id: "Blocked",
        title: "Blocked",
        tasks: [],
        color: "bg-green-150 dark:bg-green-900/30",
      },
      {
        id: "Overdue",
        title: "Overdue",
        tasks: [],
        color: "bg-red-150 dark:bg-red-900/30",
      },
      {
        id: "Completed",
        title: "Completed",
        tasks: [],
        color: "bg-green-150 dark:bg-green-900/30",
      },
    ]
export const ColumnValues=["To Do","In Progress","Overdue","Completed","Blocked" ];

export const PrioritiesFilter=["High","Low","Critical","Medium"]


//filters would be populated from here .

export const UserMap: Record<string, string> = {
  "a1b2c3d4-5678-90ab-cdef-000000000111": "Alice Doe",
  "b2c3d4e5-6789-01bc-def0-000000000222": "Bob Smith",
  "id3": "Charlie",
  "id4": "Diana"
};