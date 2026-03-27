import * as fs from 'fs';
import * as path from 'path';
import inquirer from 'inquirer';

export interface Feedback {
  id: string;
  timestamp: string;
  rating: number;
  category: 'artifact_quality' | 'context_completeness' | 'usability' | 'other';
  comments: string;
  artifactsGenerated: number;
  projectType?: string;
}

export interface FeedbackSummary {
  totalFeedback: number;
  averageRating: number;
  categoryBreakdown: Record<string, number>;
  recentFeedback: Feedback[];
}

export interface Improvement {
  id: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  category: string;
}

const FEEDBACK_FILE = 'feedback.json';

export class FeedbackEngine {
  private projectPath: string;

  constructor(projectPath: string = process.cwd()) {
    this.projectPath = projectPath;
  }

  private getFeedbackPath(): string {
    return path.join(this.projectPath, '.venture', FEEDBACK_FILE);
  }

  private ensureDirectory(): void {
    const dir = path.dirname(this.getFeedbackPath());
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  private generateId(): string {
    return `fb_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  public async collectFeedback(artifactsGenerated: number): Promise<Feedback | null> {
    console.log('\n📝 Quick Feedback\n');
    console.log('Help us improve Venture-CLI!\n');

    const { provideFeedback } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'provideFeedback',
        message: 'Would you like to provide feedback on this session?',
        default: true,
      },
    ]);

    if (!provideFeedback) {
      return null;
    }

    const { rating } = await inquirer.prompt([
      {
        type: 'list',
        name: 'rating',
        message: 'How would you rate this session?',
        choices: [
          { name: '⭐ Poor - Did not meet expectations', value: 1 },
          { name: '⭐⭐ Fair - Some issues', value: 2 },
          { name: '⭐⭐⭐ Good - Met expectations', value: 3 },
          { name: '⭐⭐⭐⭐ Great - Exceeded expectations', value: 4 },
          { name: '⭐⭐⭐⭐⭐ Excellent - Outstanding!', value: 5 },
        ],
      },
    ]);

    const { category } = await inquirer.prompt([
      {
        type: 'list',
        name: 'category',
        message: 'What area would you like to provide feedback on?',
        choices: [
          { name: 'Artifact Quality - Generated docs/structure quality', value: 'artifact_quality' },
          { name: 'Context Completeness - How well context was captured', value: 'context_completeness' },
          { name: 'Usability - CLI ease of use', value: 'usability' },
          { name: 'Other', value: 'other' },
        ],
      },
    ]);

    const { comments } = await inquirer.prompt([
      {
        type: 'editor',
        name: 'comments',
        message: 'Any specific comments or suggestions? (Optional)',
        default: '',
      },
    ]);

    const feedback: Feedback = {
      id: this.generateId(),
      timestamp: new Date().toISOString(),
      rating,
      category: category as Feedback['category'],
      comments: comments || '',
      artifactsGenerated,
    };

    await this.saveFeedback(feedback);

    console.log('\n✅ Thank you for your feedback!\n');

    return feedback;
  }

  public async saveFeedback(feedback: Feedback): Promise<void> {
    this.ensureDirectory();

    const feedbacks = await this.loadFeedbacks();
    feedbacks.push(feedback);

    fs.writeFileSync(this.getFeedbackPath(), JSON.stringify(feedbacks, null, 2));
  }

  public async loadFeedbacks(): Promise<Feedback[]> {
    const filePath = this.getFeedbackPath();

    if (!fs.existsSync(filePath)) {
      return [];
    }

    try {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  public getSummary(): FeedbackSummary {
    const feedbacks: Feedback[] = [];
    const filePath = this.getFeedbackPath();

    if (fs.existsSync(filePath)) {
      try {
        const data = fs.readFileSync(filePath, 'utf-8');
        feedbacks.push(...JSON.parse(data));
      } catch {
        // Ignore errors
      }
    }

    const totalFeedback = feedbacks.length;
    const averageRating = totalFeedback > 0
      ? feedbacks.reduce((sum, f) => sum + f.rating, 0) / totalFeedback
      : 0;

    const categoryBreakdown: Record<string, number> = {};
    feedbacks.forEach(f => {
      categoryBreakdown[f.category] = (categoryBreakdown[f.category] || 0) + 1;
    });

    const recentFeedback = feedbacks
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 10);

    return {
      totalFeedback,
      averageRating: Math.round(averageRating * 10) / 10,
      categoryBreakdown,
      recentFeedback,
    };
  }

  public suggestImprovements(): Improvement[] {
    const summary = this.getSummary();
    const improvements: Improvement[] = [];

    if (summary.averageRating < 3) {
      improvements.push({
        id: this.generateId(),
        description: 'Average rating is below 3 - consider improving overall user experience',
        priority: 'high',
        category: 'usability',
      });
    }

    if (summary.categoryBreakdown['artifact_quality'] > summary.totalFeedback * 0.5) {
      improvements.push({
        id: this.generateId(),
        description: 'Multiple feedback on artifact quality - review template content',
        priority: 'medium',
        category: 'artifact_quality',
      });
    }

    if (summary.categoryBreakdown['context_completeness'] > summary.totalFeedback * 0.3) {
      improvements.push({
        id: this.generateId(),
        description: 'Context completeness issues reported - improve brainstorming flow',
        priority: 'medium',
        category: 'context_completeness',
      });
    }

    if (summary.totalFeedback < 5) {
      improvements.push({
        id: this.generateId(),
        description: 'Limited feedback data - encourage more user feedback',
        priority: 'low',
        category: 'usability',
      });
    }

    return improvements;
  }

  public displaySummary(): void {
    const summary = this.getSummary();

    console.log('\n📊 Feedback Summary\n');
    console.log(`  Total feedback: ${summary.totalFeedback}`);
    console.log(`  Average rating: ${summary.averageRating > 0 ? '⭐'.repeat(Math.round(summary.averageRating)) + ' ' + summary.averageRating : 'N/A'}`);

    if (Object.keys(summary.categoryBreakdown).length > 0) {
      console.log('\n  By category:');
      for (const [category, count] of Object.entries(summary.categoryBreakdown)) {
        console.log(`    - ${category}: ${count}`);
      }
    }

    if (summary.recentFeedback.length > 0) {
      console.log('\n  Recent feedback:');
      summary.recentFeedback.slice(0, 3).forEach(f => {
        console.log(`    - ${'⭐'.repeat(f.rating)} ${f.category} (${new Date(f.timestamp).toLocaleDateString()})`);
      });
    }

    const improvements = this.suggestImprovements();
    if (improvements.length > 0) {
      console.log('\n💡 Suggested improvements:');
      improvements.slice(0, 3).forEach(imp => {
        console.log(`    [${imp.priority}] ${imp.description}`);
      });
    }

    console.log('');
  }
}

export default FeedbackEngine;
