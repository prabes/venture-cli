import * as fs from 'fs';
import * as path from 'path';
import inquirer from 'inquirer';
import { Context, ProductType, RepoStructure } from '../../types';

export interface ScaffoldOptions {
  projectPath: string;
  projectName: string;
  projectType: ProductType;
  force?: boolean;
  skipPrompt?: boolean;
}

export interface ScaffoldResult {
  success: boolean;
  createdFiles: string[];
  createdDirs: string[];
  errors: string[];
}

const STRUCTURE_MAP: Record<ProductType, string[]> = {
  [ProductType.WEB_APP]: [
    'frontend/src',
    'frontend/public',
    'backend/src',
    'backend/tests',
    'docs',
    'scripts',
  ],
  [ProductType.MOBILE_APP]: [
    'mobile/src',
    'mobile/android',
    'mobile/ios',
    'backend/src',
    'backend/tests',
    'docs',
    'scripts',
  ],
  [ProductType.SAAS]: [
    'frontend/src',
    'frontend/public',
    'backend/src',
    'backend/src/routes',
    'backend/src/services',
    'backend/src/models',
    'backend/tests',
    'infrastructure/terraform',
    'docs',
    'scripts',
  ],
  [ProductType.CLI_TOOL]: [
    'src',
    'src/commands',
    'src/utils',
    'tests',
    'docs',
    'scripts',
  ],
  [ProductType.AI_SYSTEM]: [
    'src',
    'src/agents',
    'src/models',
    'src/prompts',
    'src/tools',
    'tests',
    'docs',
    'scripts',
  ],
};

const BASE_FILES: Record<string, string> = {
  'package.json': JSON.stringify({
    name: '{{projectName}}',
    version: '1.0.0',
    description: '{{description}}',
    main: 'dist/index.js',
    scripts: {
      build: 'tsc',
      start: 'node dist/index.js',
      dev: 'ts-node src/index.ts',
      test: 'echo "No tests yet"',
    },
    keywords: [],
    author: '',
    license: 'ISC',
  }, null, 2),
  'tsconfig.json': JSON.stringify({
    compilerOptions: {
      target: 'ES2022',
      module: 'commonjs',
      lib: ['ES2022'],
      strict: true,
      esModuleInterop: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      outDir: './dist',
      rootDir: './src',
      declaration: true,
    },
    include: ['src/**/*'],
    exclude: ['node_modules', 'dist'],
  }, null, 2),
  'README.md': `# {{projectName}}

{{description}}

## Getting Started

\`\`\`bash
npm install
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
{{structure}}
\`\`\`
`,
  '.gitignore': `node_modules/
dist/
*.log
.env
.DS_Store
`,
};

export class RepoScaffolder {
  private context: Context;
  private projectPath: string;

  constructor(context: Context, projectPath: string = process.cwd()) {
    this.context = context;
    this.projectPath = projectPath;
  }

  public detectProductType(): ProductType | null {
    return this.context.projectType || null;
  }

  public suggestStructure(type: ProductType): RepoStructure {
    const folders = STRUCTURE_MAP[type] || [];
    
    return {
      detectedType: type,
      folderStructure: folders,
      suggestedFiles: ['package.json', 'tsconfig.json', 'README.md', '.gitignore'],
    };
  }

  public async scaffold(options: ScaffoldOptions): Promise<ScaffoldResult> {
    const result: ScaffoldResult = {
      success: false,
      createdFiles: [],
      createdDirs: [],
      errors: [],
    };

    if (!options.skipPrompt) {
      const { confirm } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'confirm',
          message: `Create project structure in ${options.projectPath}?`,
          default: true,
        },
      ]);

      if (!confirm) {
        result.errors.push('User cancelled');
        return result;
      }
    }

    try {
      const structure = this.suggestStructure(options.projectType);

      for (const dir of structure.folderStructure) {
        const fullPath = path.join(options.projectPath, dir);
        if (!fs.existsSync(fullPath)) {
          fs.mkdirSync(fullPath, { recursive: true });
          result.createdDirs.push(dir);
        }
      }

      for (const file of structure.suggestedFiles) {
        const filePath = path.join(options.projectPath, file);
        const dir = path.dirname(filePath);
        
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }

        if (!fs.existsSync(filePath) || options.force) {
          let content = BASE_FILES[file] || '';
          
          content = content.replace(/\{\{projectName\}\}/g, options.projectName);
          content = content.replace(/\{\{description\}\}/g, this.context.userInput || 'A new project');
          content = content.replace(/\{\{structure\}\}/g, structure.folderStructure.join('\n'));
          
          fs.writeFileSync(filePath, content);
          result.createdFiles.push(file);
        }
      }

      const docsPath = path.join(options.projectPath, 'docs');
      if (!fs.existsSync(docsPath)) {
        fs.mkdirSync(docsPath, { recursive: true });
        result.createdDirs.push('docs');
      }

      const systemContextPath = path.join(options.projectPath, 'system-context');
      if (!fs.existsSync(systemContextPath)) {
        fs.mkdirSync(systemContextPath, { recursive: true });
        result.createdDirs.push('system-context');
      }

      result.success = true;
    } catch (error) {
      result.errors.push(error instanceof Error ? error.message : 'Unknown error');
    }

    return result;
  }

  public async interactiveScaffold(): Promise<ScaffoldResult | null> {
    const type = this.detectProductType();
    
    if (!type) {
      const { selectedType } = await inquirer.prompt([
        {
          type: 'list',
          name: 'selectedType',
          message: 'Select project type:',
          choices: [
            { name: 'Web Application', value: ProductType.WEB_APP },
            { name: 'Mobile Application', value: ProductType.MOBILE_APP },
            { name: 'SaaS / Cloud Service', value: ProductType.SAAS },
            { name: 'CLI Tool', value: ProductType.CLI_TOOL },
            { name: 'AI System', value: ProductType.AI_SYSTEM },
          ],
        },
      ]);

      return this.scaffold({
        projectPath: this.projectPath,
        projectName: this.context.projectName || 'my-project',
        projectType: selectedType,
      });
    }

    return this.scaffold({
      projectPath: this.projectPath,
      projectName: this.context.projectName || 'my-project',
      projectType: type,
    });
  }

  public getAvailableTypes(): { value: ProductType; label: string }[] {
    return [
      { value: ProductType.WEB_APP, label: 'Web Application' },
      { value: ProductType.MOBILE_APP, label: 'Mobile Application' },
      { value: ProductType.SAAS, label: 'SaaS / Cloud Service' },
      { value: ProductType.CLI_TOOL, label: 'CLI Tool' },
      { value: ProductType.AI_SYSTEM, label: 'AI System' },
    ];
  }
}

export default RepoScaffolder;
