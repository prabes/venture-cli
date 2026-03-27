# Tutorial: Extending venture-CLI

This guide shows how to extend venture-CLI with new artifact types, product types, and commands.

## Adding a New Artifact Type

### Step 1: Update Types

Add the new artifact type to the enum in `src/types/index.ts`:

```typescript
export enum ArtifactType {
  // existing types...
  MY_CUSTOM_TYPE = 'MY_CUSTOM_TYPE',
}
```

### Step 2: Create Template

Add a new template constant in `src/core/templates/index.ts`:

```typescript
export const MY_CUSTOM_TEMPLATE = `
# {{projectName}} — Custom Document

## Section 1
{{section1}}

## Section 2
{{section2}}
`;
```

### Step 3: Add Render Method

Add a method to `TemplateEngine`:

```typescript
public renderMyCustom(): string {
  return this.render(MY_CUSTOM_TEMPLATE);
}
```

### Step 4: Register in WritingEngine

Update `src/core/writing/WritingEngine.ts` to handle the new type:

```typescript
case ArtifactType.MY_CUSTOM_TYPE:
  return this.templateEngine.renderMyCustom();
```

## Adding a New Product Type

### Step 1: Update Types

Add to `ProductType` enum in `src/types/index.ts`:

```typescript
export enum ProductType {
  // existing types...
  NEW_PRODUCT_TYPE = 'NEW_PRODUCT_TYPE',
}
```

### Step 2: Update RepoScaffolder

Modify `src/core/repo/RepoScaffolder.ts`:

```typescript
detectProductType(context: Context): ProductType {
  // Add detection logic
  if (context.userInput.includes('new-product')) {
    return ProductType.NEW_PRODUCT_TYPE;
  }
  // ... existing logic
}

generateStructure(type: ProductType): RepoStructure {
  switch (type) {
    case ProductType.NEW_PRODUCT_TYPE:
      return {
        detectedType: ProductType.NEW_PRODUCT_TYPE,
        folderStructure: ['/src', '/config', '/docs'],
        suggestedFiles: ['package.json', 'README.md'],
      };
    // ... existing cases
  }
}
```

## Adding a New Command

### Step 1: Create Command File

Create `src/commands/mycommand.ts`:

```typescript
import { Command } from 'commander';
import { ContextManager } from '../core/context';

export const myCommand = new Command('mycommand')
  .description('Description of my command')
  .option('-o, --option <value>', 'An option')
  .action(async (options) => {
    const contextManager = new ContextManager();
    const context = await contextManager.loadContext();
    
    // Command logic here
    console.log('Command executed!');
  });
```

### Step 2: Register Command

Add to `src/index.ts`:

```typescript
import { myCommand } from './commands/mycommand';

program.addCommand(myCommand);
```

## Customizing Templates

### Template Variables

All templates support these default variables:

| Variable | Description |
|----------|-------------|
| `{{projectName}}` | Project name |
| `{{projectType}}` | Product type |
| `{{generatedAt}}` | Generation timestamp |
| `{{version}}` | Document version |

### Adding Custom Variables

Extend `TemplateContext` in `src/core/templates/index.ts`:

```typescript
export interface TemplateContext extends Context {
  generatedAt: string;
  customField?: string;  // Add custom field
}
```

Update the `render` method to include your custom field:

```typescript
result = result.replace(
  /\{\{customField\}\}/g, 
  this.context.customField || ''
);
```

## Creating Custom Brainstorm Questions

Modify `src/core/brainstorm/BrainstormEngine.ts`:

```typescript
async generateQuestions(context: Context): Promise<string[]> {
  const questions = [
    // Existing questions...
    'What is your specific custom requirement?',
  ];
  
  if (context.projectType === ProductType.SOME_TYPE) {
    questions.push('Additional question for this type?');
  }
  
  return questions;
}
```

## Customizing Agent Scopes

Edit `src/core/agents/AgentGenerator.ts`:

```typescript
generateScoped(scope: AgentScope): string {
  // Add custom scope handling
  if (scope.type === 'custom') {
    return this.templateEngine.renderAgents(scope);
  }
  // ... existing logic
}
```

## Best Practices

1. **Always update types first** - Adding new enums keeps the codebase consistent
2. **Follow naming conventions** - Use UPPER_SNAKE_CASE for enums, camelCase for methods
3. **Add tests** - Create test files for new modules
4. **Document changes** - Update MODULES.md and this file
5. **Handle errors** - Use ErrorHandler for graceful failure
