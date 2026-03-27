import * as fs from 'fs';
import * as path from 'path';

export interface SampleGenerationResult {
  success: boolean;
  filePath: string;
  error?: string;
}

const SAMPLES_DIR = 'samples';

export class SampleGenerator {
  private projectPath: string;

  constructor(projectPath: string = process.cwd()) {
    this.projectPath = projectPath;
  }

  private getSamplesPath(): string {
    return path.join(this.projectPath, 'docs', SAMPLES_DIR);
  }

  private generatePRDSample(): string {
    return [
      '# Product Requirements Document (PRD)',
      '## MyProject — Sample Project Name',
      '**Version:** 1.0 — MVP',
      '**Last Updated:** March 2026',
      '**Status:** Active',
      '',
      '---',
      '',
      '## 1. Problem Statement',
      '',
      'Users currently lack a unified platform to solve their daily task management needs.',
      'Existing solutions are either too complex for small teams or too simple for growing organizations.',
      '',
      '## 2. Vision & Mission',
      '',
      '**Vision:** To be the simplest yet most powerful task management solution for small teams.',
      '',
      '**Mission:** Empower teams with intuitive task management without the learning curve.',
      '',
      '## 3. Target Users',
      '',
      '### Primary — Small Team Leads (3-10 people)',
      '- Manage small development or marketing teams',
      '- Need quick task assignment and tracking',
      '- Want minimal setup time',
      '',
      '### Secondary — Freelancers',
      '- Manage multiple client projects',
      '- Need simple time tracking',
      '- Want professional invoicing',
      '',
      '## 4. Core Features',
      '',
      '### MVP Features',
      '1. User authentication (email/password, OAuth)',
      '2. Project creation and management',
      '3. Task creation, assignment, and tracking',
      '4. Basic reporting (tasks completed, overdue)',
      '5. Team member invitations',
      '',
      '### Post-MVP Features',
      '1. Time tracking per task',
      '2. Gantt chart view',
      '3. Custom workflows',
      '4. Integration with Slack/Teams',
      '',
      '## 5. User Flow',
      '',
      'Sign Up → Create First Project → Invite Team → Create Tasks → Track Progress',
      '',
      '## 6. Technical Constraints',
      '',
      '- Mobile-responsive web app (PWA)',
      '- Offline-first architecture',
      '- Max 3-second load time',
      '- Support for 100+ concurrent users per team',
    ].join('\n');
  }

  private generateDataModelSample(): string {
    return [
      '# Data Model',
      '',
      '## Entities',
      '',
      '### User',
      '| Field | Type | Constraints |',
      '|-------|------|-------------|',
      '| id | UUID | Primary Key |',
      '| email | String | Unique, Required |',
      '| passwordHash | String | Required |',
      '| name | String | Required |',
      '| avatarUrl | String | Optional |',
      '| createdAt | DateTime | Auto |',
      '| updatedAt | DateTime | Auto |',
      '',
      '### Project',
      '| Field | Type | Constraints |',
      '|-------|------|-------------|',
      '| id | UUID | Primary Key |',
      '| name | String | Required, Max 100 |',
      '| description | Text | Optional |',
      '| ownerId | UUID | Foreign Key → User |',
      '| createdAt | DateTime | Auto |',
      '| updatedAt | DateTime | Auto |',
      '',
      '### Task',
      '| Field | Type | Constraints |',
      '|-------|------|-------------|',
      '| id | UUID | Primary Key |',
      '| title | String | Required, Max 200 |',
      '| description | Text | Optional |',
      '| status | Enum | OPEN, IN_PROGRESS, DONE |',
      '| priority | Enum | LOW, MEDIUM, HIGH |',
      '| projectId | UUID | Foreign Key → Project |',
      '| assigneeId | UUID | Foreign Key → User |',
      '| dueDate | DateTime | Optional |',
      '',
      '## Relationships',
      '',
      '- User → many Projects (owner)',
      '- User → many Tasks (assignee)',
      '- Project → many Tasks',
      '',
      '## Indexes',
      '',
      '- tasks.projectId (for filtering)',
      '- tasks.assigneeId (for my tasks)',
    ].join('\n');
  }

  private generateTechStackSample(): string {
    return [
      '# Technology Stack',
      '',
      '## Overview',
      '',
      'Modern full-stack web application using TypeScript throughout.',
      '',
      '## Frontend',
      '',
      '### Framework',
      '- Next.js 14 — React framework with App Router',
      '- React 18 — UI library',
      '',
      '### Key Libraries',
      '- Tailwind CSS — Utility-first styling',
      '- Zustand — Client-side state management',
      '- React Query — Server state and caching',
      '- Zod — Runtime validation',
      '- Lucide React — Icons',
      '',
      '## Backend',
      '',
      '### Runtime',
      '- Node.js 20 — LTS',
      '',
      '### Framework',
      '- Express.js — REST API',
      '- Prisma — ORM',
      '',
      '### Database',
      '- PostgreSQL 16 — Primary database',
      '- Redis — Session and cache',
      '',
      '### Authentication',
      '- JWT access tokens (15min)',
      '- Refresh tokens (7 days)',
      '- bcrypt for password hashing',
      '',
      '## Infrastructure',
      '',
      '### Hosting',
      '- Vercel (frontend)',
      '- Railway (backend)',
      '- Supabase (PostgreSQL)',
      '',
      '### CI/CD',
      '- GitHub Actions',
      '- Automated tests on PR',
      '- Deploy preview on every branch',
    ].join('\n');
  }

  private generateAgentsSample(): string {
    return [
      '# AGENTS.md — Sample Coding Conventions',
      '',
      '> This is a SAMPLE reference file. See actual generated AGENTS.md for project-specific rules.',
      '',
      '## Overview',
      '',
      'This document defines the coding rules and constraints for all agents working on this project.',
      '',
      '## Project Structure Rules',
      '',
      '### Backend (api or backend)',
      '',
      'src/',
      '├── modules/          # Feature modules',
      '│   └── <feature>/',
      '│       ├── controller.ts',
      '│       ├── service.ts',
      '│       ├── dto/',
      '│       └── module.ts',
      '├── common/           # Shared (guards, filters)',
      '├── config/          # Configuration',
      '└── shared-types/   # TypeScript types',
      '',
      '### Frontend (app or frontend)',
      '',
      'src/',
      '├── components/      # Reusable UI components',
      '├── hooks/           # Custom React hooks',
      '├── stores/          # Zustand stores',
      '├── services/        # API clients',
      '└── types/          # TypeScript types',
      '',
      '## Coding Rules',
      '',
      '### TypeScript',
      '- Use strict mode',
      '- No `any` types',
      '- Prefer interfaces over types',
      '- Export all types used externally',
      '',
      '### React',
      '- Functional components only',
      '- Use TypeScript for props',
      '- Prefer composition over inheritance',
      '- Keep components under 200 lines',
      '',
      '### API Design',
      '- RESTful conventions',
      '- Proper HTTP status codes',
      '- Versioned endpoints (/api/v1/)',
      '- Consistent response envelope',
      '',
      "## Do's",
      '',
      '- Write tests for new features',
      '- Document public APIs',
      '- Use meaningful variable names',
      '- Handle errors gracefully',
      '- Log important events',
      '',
      "## Don'ts",
      '',
      "- Don't use `any`",
      "- Don't skip error handling",
      "- Don't commit secrets",
      "- Don't create god objects",
      "- Don't ignore TypeScript errors",
    ].join('\n');
  }

  public async generateAll(): Promise<SampleGenerationResult[]> {
    const results: SampleGenerationResult[] = [];
    const samplesDir = this.getSamplesPath();

    const samples = [
      { name: 'PRD.sample.md', content: this.generatePRDSample() },
      { name: 'DATA_MODEL.sample.md', content: this.generateDataModelSample() },
      { name: 'TECH_STACK.sample.md', content: this.generateTechStackSample() },
      { name: 'AGENTS.sample.md', content: this.generateAgentsSample() },
    ];

    try {
      if (!fs.existsSync(samplesDir)) {
        fs.mkdirSync(samplesDir, { recursive: true });
      }

      for (const sample of samples) {
        const filePath = path.join(samplesDir, sample.name);
        
        try {
          fs.writeFileSync(filePath, sample.content);
          results.push({
            success: true,
            filePath,
          });
        } catch (error) {
          results.push({
            success: false,
            filePath,
            error: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      }
    } catch (error) {
      return [{
        success: false,
        filePath: samplesDir,
        error: error instanceof Error ? error.message : 'Unknown error',
      }];
    }

    return results;
  }

  public validateSamples(): { valid: boolean; missing: string[] } {
    const samplesDir = this.getSamplesPath();
    const required = [
      'PRD.sample.md',
      'DATA_MODEL.sample.md',
      'TECH_STACK.sample.md',
      'AGENTS.sample.md',
    ];

    const missing: string[] = [];

    for (const sample of required) {
      const filePath = path.join(samplesDir, sample);
      if (!fs.existsSync(filePath)) {
        missing.push(sample);
      }
    }

    return {
      valid: missing.length === 0,
      missing,
    };
  }
}

export default SampleGenerator;
