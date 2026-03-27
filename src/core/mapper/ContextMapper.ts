import { Context, PRDContext, TechStackContext, DataModelContext, ProductType } from '../../types';

export interface MappedContext {
  prd: PRDContext;
  techStack: TechStackContext;
  dataModel: DataModelContext;
}

export class ContextMapper {
  private context: Context;

  constructor(context: Context) {
    this.context = context;
  }

  public map(): MappedContext {
    const userInput = this.context.userInput || '';
    const projectType = this.context.projectType || ProductType.WEB_APP;

    return {
      prd: this.mapPRDContext(userInput),
      techStack: this.mapTechStackContext(userInput, projectType),
      dataModel: this.mapDataModelContext(userInput),
    };
  }

  private mapPRDContext(userInput: string): PRDContext {
    const inputLower = userInput.toLowerCase();
    
    const prd: PRDContext = {};

    prd.problemStatement = this.extractProblemStatement(userInput);
    prd.productVision = this.extractProductVision(userInput);
    prd.primaryGoals = this.extractGoals(userInput, 'primary');
    prd.secondaryGoals = this.extractGoals(userInput, 'secondary');
    prd.primaryUsers = this.extractTargetUsers(userInput, 'primary');
    prd.secondaryUsers = this.extractTargetUsers(userInput, 'secondary');
    prd.coreConcept = this.extractCoreConcept(userInput);
    prd.keyFeatures = this.extractFeatures(userInput);
    prd.mvpFeatures = this.extractMVFFeatures(userInput);
    prd.nonGoals = this.extractNonGoals(userInput);
    prd.successMetrics = this.extractSuccessMetrics(userInput);
    prd.constraints = this.extractConstraints(userInput);

    return prd;
  }

  private extractProblemStatement(input: string): string {
    const problemPatterns = [
      /problem[:\s]+(.+?)(?:\n|$)/i,
      /solving[:\s]+(.+?)(?:\n|$)/i,
      /issue[s]?[:\s]+(.+?)(?:\n|$)/i,
      /pain point[s]?[:\s]+(.+?)(?:\n|$)/i,
    ];

    for (const pattern of problemPatterns) {
      const match = input.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }

    if (input.length > 50) {
      return `Users need a better way to accomplish their goals efficiently.`;
    }

    return '';
  }

  private extractProductVision(input: string): string {
    const visionPatterns = [
      /vision[:\s]+(.+?)(?:\n|$)/i,
      /goal[s]?[:\s]+(.+?)(?:\n|$)/i,
      /purpose[:\s]+(.+?)(?:\n|$)/i,
    ];

    for (const pattern of visionPatterns) {
      const match = input.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }

    const projectName = this.context.projectName || 'this product';
    return `Build ${projectName} to help users achieve their goals efficiently.`;
  }

  private extractGoals(input: string, priority: 'primary' | 'secondary'): string[] {
    const goals: string[] = [];
    const inputLower = input.toLowerCase();

    const primaryKeywords = ['must', 'essential', 'critical', 'core', 'main'];
    const secondaryKeywords = ['should', 'nice to have', 'optional', 'future'];

    const targetKeywords = priority === 'primary' ? primaryKeywords : secondaryKeywords;

    const featureMatches = input.match(/(?:features?|capabilities?)[:\s]+(.+?)(?:\n\n|$)/i);
    if (featureMatches && featureMatches[1]) {
      const features = featureMatches[1].split(/[,;]/).map(f => f.trim()).filter(f => f);
      for (const feature of features.slice(0, 5)) {
        goals.push(feature);
      }
    }

    if (goals.length === 0 && priority === 'primary') {
      if (inputLower.includes('saas') || inputLower.includes('subscription')) {
        goals.push('Enable subscription-based revenue');
      }
      if (inputLower.includes('user') || inputLower.includes('account')) {
        goals.push('User authentication and management');
      }
      goals.push('Core functionality implementation');
    }

    return goals;
  }

  private extractTargetUsers(input: string, priority: 'primary' | 'secondary'): string {
    const userPatterns = [
      /(?:target|primary|main|intended|for) users?[:\s]+(.+?)(?:\n|$)/i,
      /(?:target|primary|main) audience[:\s]+(.+?)(?:\n|$)/i,
      /(?:helps?|for) (?:users?|people|companies?|businesses?)[:\s]+(.+?)(?:\n|$)/i,
    ];

    for (const pattern of userPatterns) {
      const match = input.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }

    if (priority === 'primary') {
      return 'End users who need the core functionality';
    }

    return 'Other stakeholders who benefit indirectly';
  }

  private extractCoreConcept(input: string): string {
    const conceptPatterns = [
      /(?:concept|idea|vision)[:\s]+(.+?)(?:\n|$)/i,
      /(?:basically|essentially|essentially)[:\s]+(.+?)(?:\n|$)/i,
    ];

    for (const pattern of conceptPatterns) {
      const match = input.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }

    const projectName = this.context.projectName || 'This application';
    return `${projectName} provides a platform for users to accomplish their goals.`;
  }

  private extractFeatures(input: string): string[] {
    const features: string[] = [];

    const featureMatch = input.match(/(?:features?|capabilities?|functionalities?)[:\s]+([\s\S]+?)(?:\n\n|$)/i);
    if (featureMatch && featureMatch[1]) {
      const lines = featureMatch[1].split(/[,;\n]/).map(l => l.trim()).filter(l => l);
      for (const line of lines.slice(0, 8)) {
        if (line.length > 3 && line.length < 100) {
          features.push(line);
        }
      }
    }

    const keywords = ['dashboard', 'login', 'admin', 'analytics', 'api', 'mobile', 'notification', 'payment'];
    for (const keyword of keywords) {
      if (input.toLowerCase().includes(keyword) && !features.some(f => f.toLowerCase().includes(keyword))) {
        features.push(keyword.charAt(0).toUpperCase() + keyword.slice(1) + ' functionality');
      }
    }

    return features;
  }

  private extractMVFFeatures(input: string): string[] {
    const mvpFeatures = this.extractFeatures(input);
    return mvpFeatures.slice(0, 3);
  }

  private extractNonGoals(input: string): string[] {
    const nonGoals: string[] = [];

    const nonGoalMatch = input.match(/(?:non-?goals?|not|exclude)[:\s]+([\s\S]+?)(?:\n\n|$)/i);
    if (nonGoalMatch && nonGoalMatch[1]) {
      const items = nonGoalMatch[1].split(/[,;\n]/).map(i => i.trim()).filter(i => i);
      for (const item of items) {
        nonGoals.push(item);
      }
    }

    return nonGoals;
  }

  private extractSuccessMetrics(input: string): string[] {
    const metrics: string[] = [];

    const metricMatch = input.match(/(?:metrics?|kpis?|success criteria)[:\s]+([\s\S]+?)(?:\n\n|$)/i);
    if (metricMatch && metricMatch[1]) {
      const items = metricMatch[1].split(/[,;\n]/).map(i => i.trim()).filter(i => i);
      for (const item of items) {
        metrics.push(item);
      }
    }

    if (metrics.length === 0) {
      metrics.push('User adoption rate');
      metrics.push('Task completion rate');
    }

    return metrics;
  }

  private extractConstraints(input: string): string {
    const constraintPatterns = [
      /(?:constraints?|limitations?|requirements?)[:\s]+(.+?)(?:\n\n|$)/i,
      /(?:budget|time|deadline)[:\s]+(.+?)(?:\n|$)/i,
    ];

    for (const pattern of constraintPatterns) {
      const match = input.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }

    return 'No specific constraints identified';
  }

  private mapTechStackContext(userInput: string, projectType: ProductType): TechStackContext {
    const inputLower = userInput.toLowerCase();
    const techStack: TechStackContext = {};

    if (inputLower.includes('react') || inputLower.includes('next')) {
      techStack.frontendFramework = 'React/Next.js';
    } else if (inputLower.includes('vue')) {
      techStack.frontendFramework = 'Vue.js';
    } else if (inputLower.includes('angular')) {
      techStack.frontendFramework = 'Angular';
    } else {
      techStack.frontendFramework = 'React (recommended)';
    }

    techStack.frontendState = inputLower.includes('state') ? 'Context API / Redux' : 'Context API';
    techStack.frontendLibraries = 'Tailwind CSS, React Query';

    if (inputLower.includes('node') || inputLower.includes('express')) {
      techStack.backendRuntime = 'Node.js';
      techStack.backendFramework = 'Express.js';
    } else if (inputLower.includes('python') || inputLower.includes('django') || inputLower.includes('fastapi')) {
      techStack.backendRuntime = 'Python';
      techStack.backendFramework = 'FastAPI';
    } else if (inputLower.includes('rust')) {
      techStack.backendRuntime = 'Rust';
      techStack.backendFramework = 'Axum';
    } else {
      techStack.backendRuntime = 'Node.js (recommended)';
      techStack.backendFramework = 'Express.js';
    }

    techStack.apiStyle = inputLower.includes('graphql') ? 'GraphQL' : 'REST API';

    if (inputLower.includes('postgres') || inputLower.includes('postgresql')) {
      techStack.primaryDatabase = 'PostgreSQL';
    } else if (inputLower.includes('mongo')) {
      techStack.primaryDatabase = 'MongoDB';
    } else if (inputLower.includes('mysql')) {
      techStack.primaryDatabase = 'MySQL';
    } else {
      techStack.primaryDatabase = 'PostgreSQL (recommended)';
    }

    techStack.caching = inputLower.includes('cache') ? 'Redis' : 'None initially';
    techStack.hosting = 'Vercel / Railway / AWS';
    techStack.cicd = 'GitHub Actions';

    return techStack;
  }

  private mapDataModelContext(userInput: string): DataModelContext {
    const dataModel: DataModelContext = {
      entities: [],
      relationships: [],
      indexes: [],
      enums: [],
    };

    const inputLower = userInput.toLowerCase();

    if (inputLower.includes('user') || inputLower.includes('auth') || inputLower.includes('account')) {
      dataModel.entities?.push({
        name: 'User',
        fields: [
          { name: 'id', type: 'UUID', required: true },
          { name: 'email', type: 'string', required: true },
          { name: 'passwordHash', type: 'string', required: true },
          { name: 'createdAt', type: 'timestamp', required: true },
        ],
      });
    }

    if (inputLower.includes('product')) {
      dataModel.entities?.push({
        name: 'Product',
        fields: [
          { name: 'id', type: 'UUID', required: true },
          { name: 'name', type: 'string', required: true },
          { name: 'description', type: 'text', required: false },
          { name: 'price', type: 'decimal', required: false },
          { name: 'createdAt', type: 'timestamp', required: true },
        ],
      });
    }

    if (inputLower.includes('order') || inputLower.includes('transaction')) {
      dataModel.entities?.push({
        name: 'Order',
        fields: [
          { name: 'id', type: 'UUID', required: true },
          { name: 'userId', type: 'UUID', required: true },
          { name: 'status', type: 'string', required: true },
          { name: 'total', type: 'decimal', required: true },
          { name: 'createdAt', type: 'timestamp', required: true },
        ],
      });
    }

    return dataModel;
  }

  public mergeWithContext(context: Context): Context {
    const mapped = this.map();
    
    const mergedPRD = {
      ...mapped.prd,
      ...(context.prd || {}),
    };
    
    const mergedTechStack = {
      ...mapped.techStack,
      ...(context.techStack || {}),
    };
    
    const mergedDataModel = {
      ...mapped.dataModel,
      ...(context.dataModel || {}),
    };
    
    return {
      ...context,
      prd: mergedPRD,
      techStack: mergedTechStack,
      dataModel: mergedDataModel,
    };
  }
}

export default ContextMapper;
