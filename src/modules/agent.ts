import type { AgentTask } from '../types';
import { SDKContext } from '../core/context';
import { randomHex } from '../utils/crypto';

type TaskHandler = (task: AgentTask) => Promise<any>;

export class AgentModule {
  private context: SDKContext;
  private tasks: Map<string, AgentTask> = new Map();
  private taskHandlers: Map<string, TaskHandler> = new Map();
  private activeAgents: number = 0;

  constructor(context: SDKContext) {
    this.context = context;
    this.initializeDefaultHandlers();
  }

  private initializeDefaultHandlers(): void {
    this.registerHandler('proof', async (task) => {
      await new Promise(resolve => setTimeout(resolve, 2000));
      return { success: true, proofId: randomHex(32) };
    });

    this.registerHandler('mix', async (task) => {
      await new Promise(resolve => setTimeout(resolve, 3000));
      return { success: true, mixId: randomHex(32) };
    });

    this.registerHandler('analysis', async (task) => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      return { score: Math.floor(Math.random() * 100) };
    });

    this.registerHandler('monitor', async (task) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { status: 'healthy', uptime: Math.random() * 100 };
    });
  }

  registerHandler(taskType: string, handler: TaskHandler): void {
    this.taskHandlers.set(taskType, handler);
  }

  async createTask(
    type: 'proof' | 'mix' | 'analysis' | 'monitor',
    priority: 'low' | 'medium' | 'high' = 'medium'
  ): Promise<AgentTask> {
    const taskId = `task_${randomHex(32)}`;

    const task: AgentTask = {
      taskId,
      type,
      status: 'pending',
      priority,
      createdAt: Date.now(),
    };

    this.tasks.set(taskId, task);
    this.context.events.emit('agent:task_created', task);

    this.executeTask(task);

    return task;
  }

  private async executeTask(task: AgentTask): Promise<void> {
    const handler = this.taskHandlers.get(task.type);
    if (!handler) {
      task.status = 'failed';
      task.error = 'No handler registered for task type';
      return;
    }

    task.status = 'processing';
    this.tasks.set(task.taskId, task);

    try {
      const result = await handler(task);
      task.status = 'completed';
      task.completedAt = Date.now();
      task.result = result;
      this.tasks.set(task.taskId, task);
      this.context.events.emit('agent:task_completed', task);
    } catch (error) {
      task.status = 'failed';
      task.completedAt = Date.now();
      task.error = error instanceof Error ? error.message : 'Unknown error';
      this.tasks.set(task.taskId, task);
    }
  }

  getTask(taskId: string): AgentTask | undefined {
    return this.tasks.get(taskId);
  }

  getAllTasks(): AgentTask[] {
    return Array.from(this.tasks.values());
  }

  getActiveTasks(): AgentTask[] {
    return this.getAllTasks().filter(
      task => task.status === 'pending' || task.status === 'processing'
    );
  }

  getCompletedTasks(): AgentTask[] {
    return this.getAllTasks().filter(task => task.status === 'completed');
  }

  getActiveAgentCount(): number {
    return this.activeAgents;
  }

  setActiveAgentCount(count: number): void {
    this.activeAgents = count;
  }
}
