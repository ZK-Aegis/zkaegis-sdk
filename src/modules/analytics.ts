import type { PrivacyMetrics } from '../types';
import { SDKContext } from '../core/context';

export interface ActivityRecord {
  timestamp: number;
  type: 'proof' | 'mix' | 'transaction';
  action: string;
  metadata: Record<string, any>;
}

export class AnalyticsModule {
  private context: SDKContext;
  private activityLog: ActivityRecord[] = [];
  private metrics: PrivacyMetrics = {
    totalProofs: 0,
    totalMixes: 0,
    privateTxCount: 0,
    publicTxCount: 0,
    privacyScore: 0,
    activeAgents: 0,
  };

  constructor(context: SDKContext) {
    this.context = context;
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    if (!this.context.config.enableAnalytics) {
      return;
    }

    this.context.events.on('proof:generated', (event) => {
      this.metrics.totalProofs++;
      this.metrics.privateTxCount++;
      this.recordActivity('proof', 'generated', event.data);
      this.updatePrivacyScore();
    });

    this.context.events.on('mix:completed', (event) => {
      this.metrics.totalMixes++;
      this.metrics.privateTxCount++;
      this.recordActivity('mix', 'completed', event.data);
      this.updatePrivacyScore();
    });

    this.context.events.on('agent:task_completed', () => {
      this.updatePrivacyScore();
    });
  }

  private recordActivity(
    type: 'proof' | 'mix' | 'transaction',
    action: string,
    metadata: Record<string, any>
  ): void {
    this.activityLog.push({
      timestamp: Date.now(),
      type,
      action,
      metadata,
    });

    if (this.activityLog.length > 1000) {
      this.activityLog = this.activityLog.slice(-500);
    }
  }

  private updatePrivacyScore(): void {
    const totalTx = this.metrics.privateTxCount + this.metrics.publicTxCount;
    if (totalTx === 0) {
      this.metrics.privacyScore = 0;
      return;
    }

    const baseScore = (this.metrics.privateTxCount / totalTx) * 100;
    
    const proofBonus = Math.min(this.metrics.totalProofs * 0.5, 10);
    const mixBonus = Math.min(this.metrics.totalMixes * 1, 15);
    
    this.metrics.privacyScore = Math.min(baseScore + proofBonus + mixBonus, 100);
  }

  getMetrics(): PrivacyMetrics {
    return { ...this.metrics };
  }

  getActivity(limit: number = 50): ActivityRecord[] {
    return this.activityLog
      .slice(-limit)
      .reverse();
  }

  getActivityByType(type: 'proof' | 'mix' | 'transaction'): ActivityRecord[] {
    return this.activityLog.filter(record => record.type === type);
  }

  getPrivacyScore(): number {
    return this.metrics.privacyScore;
  }

  getPrivacyBreakdown(): { private: number; public: number; percentage: number } {
    const total = this.metrics.privateTxCount + this.metrics.publicTxCount;
    return {
      private: this.metrics.privateTxCount,
      public: this.metrics.publicTxCount,
      percentage: total > 0 ? (this.metrics.privateTxCount / total) * 100 : 0,
    };
  }

  incrementPublicTx(): void {
    this.metrics.publicTxCount++;
    this.updatePrivacyScore();
  }

  reset(): void {
    this.metrics = {
      totalProofs: 0,
      totalMixes: 0,
      privateTxCount: 0,
      publicTxCount: 0,
      privacyScore: 0,
      activeAgents: 0,
    };
    this.activityLog = [];
  }
}
