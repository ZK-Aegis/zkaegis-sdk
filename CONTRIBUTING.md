# Contributing to ZKAegis SDK

Thank you for your interest in contributing to ZKAegis SDK! This document provides guidelines and instructions for contributing.

## 🌟 Ways to Contribute

- **Report bugs** - Open an issue describing the bug
- **Suggest features** - Share your ideas for improvements
- **Submit PRs** - Fix bugs or implement features
- **Improve docs** - Help make our documentation better
- **Write examples** - Create example projects using the SDK

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Description** - Clear description of the bug
2. **Steps to reproduce** - Minimal steps to reproduce the issue
3. **Expected behavior** - What you expected to happen
4. **Actual behavior** - What actually happened
5. **Environment** - SDK version, Node.js version, browser, etc.
6. **Code sample** - Minimal code that reproduces the issue

## 💡 Suggesting Features

Feature requests are welcome! Please provide:

1. **Use case** - Why is this feature needed?
2. **Proposed solution** - How should it work?
3. **Alternatives** - Other approaches you've considered
4. **Additional context** - Any other relevant information

## 🔨 Development Setup

```bash
# Clone repository
git clone https://github.com/ZK-Aegis/zkaegis-sdk.git
cd zkaegis-sdk

# Install dependencies
npm install

# Build SDK
npm run build

# Watch mode for development
npm run dev

# Run tests
npm test

# Type checking
npm run typecheck

# Lint code
npm run lint
```

## 📝 Pull Request Process

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Make** your changes
4. **Test** your changes thoroughly
5. **Commit** with clear messages (`git commit -m 'Add amazing feature'`)
6. **Push** to your fork (`git push origin feature/amazing-feature`)
7. **Open** a Pull Request

### PR Guidelines

- Write clear, descriptive commit messages
- Include tests for new features
- Update documentation as needed
- Follow existing code style
- Ensure all tests pass
- Keep PRs focused and atomic

## 📋 Code Style

- Use TypeScript for all code
- Follow the existing code formatting
- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Keep functions small and focused

## 🧪 Testing

- Write unit tests for new features
- Ensure existing tests still pass
- Test in both Node.js and browser environments
- Include integration tests where appropriate

## 📚 Documentation

- Update README.md for user-facing changes
- Add JSDoc comments to new functions
- Include code examples for new features
- Update API documentation

## 📜 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the community

## 🎯 Priorities

Current focus areas:

1. Improving ZK proof generation performance
2. Adding more wallet adapter support
3. Enhancing analytics capabilities
4. Expanding test coverage
5. Improving documentation

## 🙋 Questions?

Feel free to:
- Open an issue for discussion
- Join our Discord server
- Email us at dev@zkaegis.io

## 📄 License

By contributing, you agree that your contributions will be licensed under the Apache-2.0 License.

Thank you for contributing to ZKAegis SDK! 🎉
