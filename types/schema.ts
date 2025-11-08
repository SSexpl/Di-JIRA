export interface Item {
  __typename: string; // e.g., "Issue"
  id: string;
  typeId: string; // original id field from Issue
  title: string;
  body: string; // description
  url: string;
  createdAt: string; // ISO date string
  state: "OPEN" | "CLOSED"; // can be extended if needed
  author: Author;
  assignees: {
    nodes: Assignee[];
  };
  labels: {
    nodes: Label[];
  };
  milestone: Milestone | null;
  repository: Repository;
  projectItems: {
    nodes: ProjectItem[];
    
  };
  startDate: string; // optional / can be undefined
    endDate: string;
    status: string;
}

interface Author {
  login: string;
}

interface Assignee {
  id: string;
  login: string;
}

interface Label {
  id: string;
  name: string;
}

interface Milestone {
  id: string;
  title: string;
  dueOn: string; // ISO date string
}

interface Repository {
  id: string;
  nameWithOwner: string;
}

interface ProjectItem {
  project: Project;
}

interface Project {
  id: string;
  title: string;
  number: number;
}
