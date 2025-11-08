// src/data/mockTasks.ts
import { Task } from "@/types/kanban"
import {Column} from "@/types/kanban"
import type { Item } from "@/types/schema"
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
  "PVT_kwDOCAJjG84BAg_U": "DataForge",
  "PVT_kwDOCAJjG84BEu1A": "Dijkstra Web",
  "PVT_kwDOCAJjG84BEy9x": "Resume and CV",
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


export const mockGithubItems: Item[] = [
  {
    __typename: "Issue",
    id:"item1",
    typeId: "I_kwDOPLiA8s7Pue9U",
    title: "[Feature][Integration] Create Integration Endpoint to give base data for Resume",
    body: "Dummy body text for the issue to test description field in task card and detail modal.",
    url: "https://github.com/Dijkstra-Edu/Dataforge/issues/26",
    createdAt: "2025-10-05T18:57:37Z",
    state: "OPEN",
    author: { login: "JRS296" },
    assignees: {
      nodes: [
        { id: "MDQ6VXNlcjcwOTY1NDcy", login: "JRS296" },
        { id: "U_kgDOCeP5gQ", login: "AbdulWahab938" }
      ]
    },
    labels: {
      nodes: [{ id: "LA_kwDOPLiA8s8AAAACFIRiIQ", name: "help wanted" }]
    },
    milestone: {
      id: "MI_kwDOPLiA8s4A0tLL",
      title: "Dijkstra Soft Launch - Dataforge (v1.0)",
      dueOn: "2025-11-28T00:00:00Z"
    },
    repository: { id: "R_kgDOPLiA8g", nameWithOwner: "Dijkstra-Edu/Dataforge" },
    projectItems: {
      nodes: [
        { project: { id: "PVT_kwDOCAJjG84BAg_U", title: "DataForge", number: 2 } },
        { project: { id: "PVT_kwDOCAJjG84BEu1A", title: "Dijkstra Web", number: 7 } },
        { project: { id: "PVT_kwDOCAJjG84BEy9x", title: "Resume and CV", number: 9 } }
      ],
      
    },
    startDate: "2025-10-10T00:00:00Z",
      endDate: "2025-11-10T00:00:00Z",
      status: "In Progress"
  },
  {
    __typename: "Issue",
    id: "item2",
    typeId: "item2",
    title: "[Bug] Room creation form validation fails on empty description",
    body:"Dummy body text for the issue to test description field in task card and detail modal.",
    url: "https://github.com/Dijkstra-Edu/RoomManager/issues/15",
    createdAt: "2025-09-20T11:34:22Z",
    state: "OPEN",
    author: { login: "AbdulWahab938" },
    assignees: {
      nodes: [{ id: "U_kgDOCeP5gQ", login: "AbdulWahab938" }]
    },
    labels: {
      nodes: [
        { id: "LA_kwDOPLiA8s8AAAACBUGFIX", name: "bug" },
        { id: "LA_kwDOPLiA8s8AAAACPRIORITY", name: "high priority" }
      ]
    },
    milestone: {
      id: "MI_kwDOPLiA8s4A0tLM",
      title: "RoomManager v2.1",
      dueOn: "2025-12-05T00:00:00Z"
    },
    repository: { id: "R_kgDOPLiA8r", nameWithOwner: "Dijkstra-Edu/RoomManager" },
    projectItems: {
      nodes: [
        { project: { id: "PVT_kwDOCAJjG84BEu1A", title: "Dijkstra Web", number: 7 } }
      ],
     
    },
     startDate: "2025-09-25T00:00:00Z",
      endDate: "2025-10-05T00:00:00Z",
      status: "To Do"
  },
  {
    __typename: "Issue",
    id: "item3",
    typeId: "item3",
    title: "[Feature] Add weekly cleaning schedule reminder in Vclesn app",
    body: "Dummy body text for the issue to test description field in task card and detail modal.",
    url: "https://github.com/Dijkstra-Edu/Vclesn/issues/42",
    createdAt: "2025-10-10T09:10:00Z",
    state: "OPEN",
    author: { login: "ShivanshSahai" },
    assignees: {
      nodes: [{ id: "U_kgDOCvcle1", login: "ShivanshSahai" }]
    },
    labels: {
      nodes: [{ id: "LA_kwDOPLiA8s8AAAACFEAT", name: "enhancement" }]
    },
    milestone: {
      id: "MI_kwDOPLiA8s4A0vAB",
      title: "Vclesn 1.5 Release",
      dueOn: "2025-12-20T00:00:00Z"
    },
    repository: { id: "R_kgDOVclesn", nameWithOwner: "Dijkstra-Edu/Vclesn" },
    projectItems: {
      nodes: [
        { project: { id: "PVT_kwDOCAJjG84BEu1B", title: "Vclesn App", number: 10 } }
      ],
    
    },
      startDate: "2025-10-12T00:00:00Z",
      endDate: "2025-11-20T00:00:00Z",
      status: "In Progress"
  },
  {
    __typename: "Issue",
    id: "item4",
    typeId: "item4",
    title: "[Docs] Improve README with setup instructions and contribution guide",
    body: "Dummy body text for the issue to test description field in task card and detail modal.",
    url: "https://github.com/Dijkstra-Edu/Dataforge/issues/31",
    createdAt: "2025-09-28T14:45:00Z",
    state: "CLOSED",
    author: { login: "AbdulWahab938" },
    assignees: {
      nodes: [{ id: "MDQ6VXNlcjcwOTY1NDcy", login: "JRS296" }]
    },
    labels: {
      nodes: [{ id: "LA_kwDOPLiA8s8AAAACDOCS", name: "documentation" }]
    },
    milestone: {
      id: "MI_kwDOPLiA8s4A0tLL",
      title: "Dijkstra Soft Launch - Dataforge (v1.0)",
      dueOn: "2025-11-28T00:00:00Z"
    },
    repository: { id: "R_kgDOPLiA8g", nameWithOwner: "Dijkstra-Edu/Dataforge" },
    projectItems: {
      nodes: [
        { project: { id: "PVT_kwDOCAJjG84BAg_U", title: "DataForge", number: 2 } }
      ],
      
    },
    startDate: "2025-09-29T00:00:00Z",
      endDate: "2025-10-04T00:00:00Z",
      status: "Completed"
  }
];
