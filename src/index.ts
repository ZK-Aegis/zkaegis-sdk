import type { ZKAegisConfig } from './types';
import { SDKContext } from './core/context';
import { ZKProofModule } from './modules/zkproof';
import { MixerModule } from './modules/mixer';
import { NetworkModule } from './modules/network';
import { WalletModule } from './modules/wallet';
import { AnalyticsModule } from './modules/analytics';
import { AgentModule } from './modules/agent';

export class ZKAegisSDK {
  private context: SDKContext;

  public readonly zkProof: ZKProofModule;
  public readonly mixer: MixerModule;
  public readonly network: NetworkModule;
  public readonly wallet: WalletModule;
  public readonly analytics: AnalyticsModule;
  public readonly agent: AgentModule;

  constructor(config: ZKAegisConfig) {
    this.context = new SDKContext(config);

    this.zkProof = new ZKProofModule(this.context, config.prover);
    this.mixer = new MixerModule(this.context);
    this.network = new NetworkModule(this.context);
    this.wallet = new WalletModule(this.context);
    this.analytics = new AnalyticsModule(this.context);
    this.agent = new AgentModule(this.context);
  }

  on = this.context.events.on.bind(this.context.events);
  once = this.context.events.once.bind(this.context.events);
  off = this.context.events.off.bind(this.context.events);

  getConfig() {
    return this.context.config;
  }

  cleanup(): void {
    this.mixer.cleanup();
    this.context.events.removeAllListeners();
  }

  async healthCheck(): Promise<boolean> {
    return await this.context.healthCheck();
  }

  getVersion(): string {
    return '0.1.0';
  }
}

export * from './types';
export * from './core/errors';
export { SDKContext } from './core/context';
export { ZKProofModule } from './modules/zkproof';
export { MixerModule } from './modules/mixer';
export { NetworkModule } from './modules/network';
export { WalletModule } from './modules/wallet';
export { AnalyticsModule } from './modules/analytics';
export { AgentModule } from './modules/agent';
