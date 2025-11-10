# Changelog

All notable changes to ZKAegis SDK will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Real ZK STARK proof generation integration
- Additional wallet adapter support
- Enhanced analytics dashboards
- WebSocket support for real-time updates
- Smart contract integration

## [0.1.0] - 2025-01-10

### Added
- Initial SDK release
- ZK Proof module with generation and verification
- Privacy Mixer with multiple pools and delay options
- Network module for Solana interaction (Mainnet, Devnet, Testnet)
- Wallet module with adapter interface
- Analytics module for privacy metrics
- AI Agent module for task automation
- Event system for SDK-wide events
- React hooks for all modules
- TypeScript type definitions
- Comprehensive documentation
- Example projects (Node.js, Browser, React)
- Error handling with custom error classes
- Mock prover for development

### Module Details

#### ZK Proof Module
- Generate zero-knowledge proofs
- Verify proofs cryptographically
- Proof history management
- Event emission for proof lifecycle

#### Mixer Module
- Three pool tiers (Small, Medium, Large)
- Customizable delays (1h, 6h, 24h, 72h)
- Mix status tracking
- Withdrawal functionality

#### Network Module
- Solana connection management
- Balance queries
- Transaction sending and confirmation
- Health checks

#### Wallet Module
- Wallet adapter interface
- Connect/disconnect functionality
- Transaction and message signing
- Event-based connection status

#### Analytics Module
- Privacy score calculation
- Transaction tracking (private vs public)
- Activity logging
- Privacy breakdown metrics

#### Agent Module
- Task creation and management
- Multiple task types (proof, mix, analysis, monitor)
- Priority-based execution
- Task result handling

### React Hooks
- `useZKAegis` - Main SDK hook
- `useZKProof` - ZK proof generation and verification
- `useMixer` - Privacy mixing operations
- `useWallet` - Wallet connection management
- `useAnalytics` - Privacy metrics and analytics
- `ZKAegisProvider` - Context provider for React apps

### Infrastructure
- TypeScript 5+ with strict mode
- Dual build output (CJS + ESM)
- Tree-shaking support
- Source maps for debugging
- Comprehensive type definitions
- Unit test framework setup

### Documentation
- Complete README with examples
- API documentation
- React integration guide
- Contributing guidelines
- Example projects

## [0.0.1] - 2025-01-09

### Added
- Project initialization
- Basic repository structure
- Initial package configuration

---

## Release Types

- **Major** (X.0.0): Breaking changes
- **Minor** (0.X.0): New features, backward compatible
- **Patch** (0.0.X): Bug fixes, backward compatible

## Links

- [GitHub Repository](https://github.com/ZK-Aegis/zkaegis-sdk)
