
import { Pillar, Lab } from './types';

export const PILLARS: Pillar[] = [
  {
    id: 'product',
    name: 'Product Management',
    description: 'Master the art of building products that users love.',
    icon: '📦',
    outcomes: ['Product Manager', 'Associate PM', 'Technical PM'],
    steps: [
      {
        id: 'p1',
        title: 'Foundations & Vision',
        difficulty: 'Beginner',
        description: 'Understand product vision, market research, and user personas.',
        skills: ['Market Research', 'User Personas', 'Vision Statements'],
        resources: [
          { title: 'Google PM (Product Modules)', url: 'https://www.coursera.org/professional-certificates/google-project-management', type: 'Course', source: 'Coursera' },
          { title: 'Product School Webinars', url: 'https://productschool.com/resources', type: 'Recording', source: 'Product School' }
        ],
        assignment: 'Create a 1-page vision document for a hypothetical fitness app.'
      },
      {
        id: 'p2',
        title: 'The PRD & Roadmap',
        difficulty: 'Intermediate',
        description: 'Writing effective PRDs and mapping out future features.',
        skills: ['PRD Writing', 'Roadmapping', 'Prioritization'],
        resources: [
          { title: 'Mind the Product Case Studies', url: 'https://www.mindtheproduct.com', type: 'Article', source: 'Mind the Product' }
        ],
        assignment: 'Write a PRD for a "Search" feature in a grocery app.'
      },
      {
        id: 'p3',
        title: 'Metrics & Strategy',
        difficulty: 'Advanced',
        description: 'Master OKRs, North Star metrics, and competitive strategy.',
        skills: ['OKRs', 'North Star Metric', 'MVP Definition'],
        resources: [
          { title: 'Advanced Strategy Webinar', url: 'https://productschool.com/resources', type: 'Live', source: 'Product School' }
        ],
        assignment: 'Define 3 OKRs for a product launching in a new market.'
      }
    ]
  },
  {
    id: 'project',
    name: 'Project Management',
    description: 'Learn traditional and hybrid methodologies to deliver on time.',
    icon: '📊',
    outcomes: ['Project Manager', 'Program Manager', 'Operations Lead'],
    steps: [
      {
        id: 'pj1',
        title: 'Basics of Planning',
        difficulty: 'Beginner',
        description: 'Scope, cost, risk, and procurement fundamentals.',
        skills: ['Scope Mgmt', 'Cost Estimating', 'Risk Planning'],
        resources: [
          { title: 'PMI Basics Course', url: 'https://www.pmi.org/learning/training-development/free-elearning-courses', type: 'Course', source: 'PMI' }
        ],
        assignment: 'Create a simple Work Breakdown Structure (WBS) for a website launch.'
      },
      {
        id: 'pj2',
        title: 'Execution & Monitoring',
        difficulty: 'Intermediate',
        description: 'Managing stakeholders and hybrid methodologies.',
        skills: ['Stakeholder Mgmt', 'Gantt Charts', 'Milestones'],
        resources: [
          { title: 'Open University PM Course', url: 'https://www.open.edu/openlearn/money-business/project-management', type: 'Course', source: 'OpenLearn' }
        ],
        assignment: 'Build a Gantt Chart using Trello or ClickUp for a 3-month project.'
      }
    ]
  },
  {
    id: 'agile',
    name: 'Agile & Scrum',
    description: 'Become a servant leader and facilitate high-performing teams.',
    icon: '🔄',
    outcomes: ['Scrum Master', 'Agile Coach', 'Delivery Lead'],
    steps: [
      {
        id: 'ag1',
        title: 'Scrum Fundamentals',
        difficulty: 'Beginner',
        description: 'Roles, events, and artifacts in the Scrum framework.',
        skills: ['Scrum Roles', 'Sprint Events', 'Artifacts'],
        resources: [
          { title: 'Scrum.org Webinars', url: 'https://www.scrum.org/resources', type: 'Live', source: 'Scrum.org' }
        ],
        assignment: 'Prepare a 5-minute presentation explaining the Role of a Scrum Master.'
      },
      {
        id: 'ag2',
        title: 'Metrics & Coaching',
        difficulty: 'Intermediate',
        description: 'Velocity, burn-down charts, and servant leadership.',
        skills: ['Velocity', 'Burn-down Charts', 'Coaching'],
        resources: [
          { title: 'Atlassian Agile Coach', url: 'https://www.atlassian.com/agile', type: 'Article', source: 'Atlassian' }
        ],
        assignment: 'Analyze a burn-down chart and identify potential team bottlenecks.'
      }
    ]
  }
];

export const LABS: Lab[] = [
  { 
    name: 'Jira', 
    area: 'Agile / Scrum', 
    url: 'https://www.atlassian.com/software/jira/free', 
    tier: 'Free Cloud',
    description: 'Industry-standard tool for agile project management and issue tracking.'
  },
  { 
    name: 'Confluence', 
    area: 'Documentation', 
    url: 'https://www.atlassian.com/software/confluence/free', 
    tier: 'Free',
    description: 'Collaborative workspace for documentation, meeting notes, and project requirements.'
  },
  { 
    name: 'Notion', 
    area: 'Product Docs', 
    url: 'https://www.notion.so/personal', 
    tier: 'Free Personal',
    description: 'All-in-one workspace for product documentation, PRDs, and personal organization.'
  },
  { 
    name: 'BPMN.io', 
    area: 'Process Modeling', 
    url: 'https://bpmn.io/', 
    tier: 'Free',
    description: 'Web-based tool for modeling business processes and workflows using BPMN 2.0.'
  },
  { 
    name: 'Figma', 
    area: 'Wireframing', 
    url: 'https://www.figma.com/pricing/', 
    tier: 'Starter',
    description: 'Collaborative interface design tool for wireframing, prototyping, and user journeys.'
  },
  { 
    name: 'Miro', 
    area: 'Story Mapping', 
    url: 'https://miro.com/pricing/', 
    tier: 'Free Tier',
    description: 'Online whiteboard for visual collaboration, story mapping, and roadmapping.'
  }
];
