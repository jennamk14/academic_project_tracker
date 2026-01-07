# Contributing to Research Project Tracker

First off, thank you for considering contributing! 🎉

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title** - Describe the issue concisely
- **Steps to reproduce** - How to trigger the bug
- **Expected behavior** - What should happen
- **Actual behavior** - What actually happens
- **Screenshots** - If applicable
- **Environment** - OS, Node version, browser

### 💡 Suggesting Features

Feature requests are welcome! Include:

- **Use case** - Why is this feature needed?
- **Proposed solution** - How should it work?
- **Alternatives** - Other solutions you've considered
- **Examples** - Similar features in other apps

### 🔀 Pull Requests

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Make** your changes
4. **Test** your changes thoroughly
5. **Commit** with clear messages
6. **Push** to your fork
7. **Open** a Pull Request

#### PR Guidelines

- Keep changes focused and atomic
- Update documentation if needed
- Add tests for new features
- Follow existing code style
- Write clear commit messages

## Development Setup

```bash
# Clone your fork
git clone https://github.com/your-username/project_tracker.git
cd project_tracker

# Install dependencies
npm install
cd src/frontend && npm install && cd ../..

# Start development server
npm run dev
```

## Code Style

- Use ES6+ features
- Follow existing patterns
- Use meaningful variable names
- Comment complex logic
- Keep functions focused and small

## Testing

Before submitting:

- [ ] Test on your machine
- [ ] Check browser console for errors
- [ ] Test major user flows
- [ ] Verify no regressions

## Documentation

Update documentation when:

- Adding new features
- Changing existing features
- Fixing bugs that affect usage
- Adding new configuration options

## Commit Message Format

```
type: brief description

Longer explanation if needed

Fixes #issue-number
```

**Types:**
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Formatting
- `refactor:` Code restructuring
- `test:` Tests
- `chore:` Maintenance

## Community Guidelines

- Be respectful and inclusive
- Help others learn
- Give constructive feedback
- Assume good intentions
- Celebrate contributions

## Questions?

- Open a [Discussion](https://github.com/yourusername/project_tracker/discussions)
- Ask in issues
- Tag maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for making this project better!** 🙏
