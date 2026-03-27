export enum Mode {
  BRAINSTORM = 'BRAINSTORM',
  WRITING = 'WRITING',
}

export enum ArtifactType {
  PRD = 'PRD',
  TECH_STACK = 'TECH_STACK',
  DATA_MODEL = 'DATA_MODEL',
  API_SPEC = 'API_SPEC',
  AGENTS = 'AGENTS',
  TIMELINE = 'TIMELINE',
  DESIGN_GUIDELINES = 'DESIGN_GUIDELINES',
}

export enum ProductType {
  WEB_APP = 'WEB_APP',
  MOBILE_APP = 'MOBILE_APP',
  SAAS = 'SAAS',
  CLI_TOOL = 'CLI_TOOL',
  AI_SYSTEM = 'AI_SYSTEM',
}

export enum ContextCase {
  NO_CONTEXT = 'NO_CONTEXT',
  PARTIAL_CONTEXT = 'PARTIAL_CONTEXT',
  FULL_CONTEXT = 'FULL_CONTEXT',
}

export interface PRDContext {
  problemStatement?: string;
  productVision?: string;
  primaryGoals?: string[];
  secondaryGoals?: string[];
  primaryUsers?: string;
  secondaryUsers?: string;
  coreConcept?: string;
  keyFeatures?: string[];
  userFlow?: string;
  mvpFeatures?: string[];
  postMvpFeatures?: string[];
  nonGoals?: string[];
  successMetrics?: string[];
  constraints?: string;
  designPrinciples?: string[];
}

export interface TechStackContext {
  frontendFramework?: string;
  frontendLibraries?: string;
  frontendState?: string;
  backendRuntime?: string;
  backendFramework?: string;
  apiStyle?: string;
  primaryDatabase?: string;
  caching?: string;
  hosting?: string;
  cicd?: string;
}

export interface DataModelContext {
  entities?: Entity[];
  relationships?: Relationship[];
  indexes?: string[];
  enums?: string[];
}

export interface Entity {
  name: string;
  fields: Field[];
}

export interface Field {
  name: string;
  type: string;
  required: boolean;
  description?: string;
}

export interface Relationship {
  from: string;
  to: string;
  type: 'one-to-one' | 'one-to-many' | 'many-to-many';
}

export interface Context {
  userInput: string;
  existingDocs: string[];
  previousOutputs: Artifact[];
  projectName?: string;
  projectType?: ProductType;
  prd?: PRDContext;
  techStack?: TechStackContext;
  dataModel?: DataModelContext;
}

export interface Session {
  mode: Mode;
  contextCompleteness: number;
  generatedArtifacts: Artifact[];
  currentArtifact?: ArtifactType;
  iterationCount: number;
  startedAt: Date;
}

export interface Artifact {
  type: ArtifactType;
  content: string;
  metadata: {
    createdAt: Date;
    version: string;
    filePath?: string;
  };
}

export interface BrainstormOutput {
  understanding: string;
  gaps: string[];
  suggestions: string[];
  nextQuestions: string[];
  completenessScore: number;
}

export interface RepoStructure {
  detectedType: ProductType;
  folderStructure: string[];
  suggestedFiles: string[];
  baseCommands?: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface UserPreferences {
  defaultMode: Mode;
  autoSave: boolean;
  verbose: boolean;
  colorOutput: boolean;
}

export interface AgentScope {
  name: string;
  type: 'root' | 'backend' | 'frontend' | 'agent';
  description?: string;
  philosophy?: string;
  architecture?: string;
  executionFlow?: string;
  responsibilities: string[];
  constraints: string[];
  codingRules: string[];
  doList: string[];
  dontList: string[];
}
