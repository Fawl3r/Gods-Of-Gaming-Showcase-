# 🤝 Contributing Guidelines

Thank you for your interest in contributing to the Gods of Gaming NFT Marketplace! This document provides guidelines and best practices for contributing to the project.

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Code Standards](#code-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing Requirements](#testing-requirements)
- [Documentation](#documentation)
- [Issue Reporting](#issue-reporting)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git
- Basic knowledge of React, TypeScript, and Web3

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/yourusername/gods-of-gaming-showcase.git
   cd gods-of-gaming-showcase
   ```

3. Add the upstream repository:
   ```bash
   git remote add upstream https://github.com/originalowner/gods-of-gaming-showcase.git
   ```

## 🛠️ Development Setup

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Run development server
npm run dev
```

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run type-check   # TypeScript type checking

# Testing
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage

# Security
npm run security:audit # Security audit
npm run security:fix   # Fix security issues
```

## 📝 Code Standards

### TypeScript Guidelines

- **Strict Mode**: Always use TypeScript strict mode
- **Type Definitions**: Define interfaces for all data structures
- **Generic Types**: Use generics for reusable components
- **No `any`**: Avoid using `any` type unless absolutely necessary

```typescript
// ✅ Good
interface NFTProps {
  nft: NFT;
  onSelect?: (nft: NFT) => void;
}

// ❌ Bad
const NFTComponent = (props: any) => {
  // ...
};
```

### React Best Practices

- **Functional Components**: Use functional components with hooks
- **Custom Hooks**: Extract reusable logic into custom hooks
- **Memoization**: Use `React.memo`, `useMemo`, and `useCallback` appropriately
- **Error Boundaries**: Wrap components with error boundaries

```typescript
// ✅ Good
const NFTComponent = React.memo<NFTProps>(({ nft, onSelect }) => {
  const handleClick = useCallback(() => {
    onSelect?.(nft);
  }, [nft, onSelect]);

  return (
    <div onClick={handleClick}>
      {/* Component content */}
    </div>
  );
});

// ❌ Bad
const NFTComponent = ({ nft, onSelect }) => {
  return (
    <div onClick={() => onSelect(nft)}>
      {/* Component content */}
    </div>
  );
};
```

### Component Structure

```typescript
// Component file structure
import React from 'react';
import styles from './Component.module.css';

interface ComponentProps {
  // Props interface
}

const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // Hooks
  // Event handlers
  // Render logic
  
  return (
    <div className={styles.container}>
      {/* JSX */}
    </div>
  );
};

export default Component;
```

### CSS Guidelines

- **CSS Modules**: Use CSS Modules for component styles
- **BEM Methodology**: Follow BEM naming convention
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Ensure proper contrast and focus states

```css
/* ✅ Good */
.nftCard {
  background: #1a1a1a;
  border-radius: 8px;
  transition: transform 0.2s ease;
}

.nftCard:hover {
  transform: translateY(-2px);
}

.nftCard__image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.nftCard__title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #fff;
}

/* ❌ Bad */
.card {
  background: #1a1a1a;
  border-radius: 8px;
}

.image {
  width: 100%;
}
```

## 📝 Commit Guidelines

### Commit Message Format

```
type(scope): description

[optional body]

[optional footer]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```bash
# ✅ Good
feat(nft): add search functionality to NFT grid
fix(marketplace): resolve pagination issue on mobile
docs(readme): update installation instructions
test(components): add unit tests for SearchBar component

# ❌ Bad
fix stuff
update
changes
```

## 🔄 Pull Request Process

### Before Submitting

1. **Update your fork**:
   ```bash
   git fetch upstream
   git checkout main
   git merge upstream/main
   ```

2. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes** following the code standards

4. **Run tests and linting**:
   ```bash
   npm run test
   npm run lint
   npm run type-check
   ```

5. **Commit your changes** with descriptive commit messages

6. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots to help explain your changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

## 🧪 Testing Requirements

### Test Coverage

- **Minimum Coverage**: 70% for new code
- **Component Tests**: Test user interactions and rendering
- **Hook Tests**: Test custom hook logic
- **Utility Tests**: Test pure functions and validation

### Writing Tests

```typescript
// Component test example
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../SearchBar';

describe('SearchBar Component', () => {
  it('should call onSearch when user types', async () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);
    
    const input = screen.getByPlaceholderText('Search NFTs...');
    fireEvent.change(input, { target: { value: 'test' } });
    
    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('test');
    });
  });
});
```

### Test Structure

```
__tests__/
├── components/
│   ├── SearchBar.test.tsx
│   └── NFTGrid.test.tsx
├── hooks/
│   ├── useDebounce.test.ts
│   └── usePagination.test.ts
└── utils/
    ├── validation.test.ts
    └── formatting.test.ts
```

## 📚 Documentation

### Code Documentation

- **JSDoc Comments**: Document complex functions and components
- **README Updates**: Update README for new features
- **API Documentation**: Document new API endpoints
- **Architecture Docs**: Update architecture documentation

```typescript
/**
 * Custom hook for debouncing values
 * @param value - The value to debounce
 * @param delay - The delay in milliseconds
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, delay: number): T {
  // Implementation
}
```

### Documentation Structure

```
docs/
├── ARCHITECTURE.md
├── API.md
├── DEPLOYMENT.md
└── CONTRIBUTING.md
```

## 🐛 Issue Reporting

### Bug Reports

When reporting bugs, please include:

1. **Description**: Clear description of the issue
2. **Steps to Reproduce**: Detailed steps to reproduce the bug
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Environment**: Browser, OS, Node.js version
6. **Screenshots**: If applicable

### Feature Requests

When requesting features, please include:

1. **Description**: Clear description of the feature
2. **Use Case**: Why this feature would be useful
3. **Proposed Solution**: How you think it should work
4. **Alternatives**: Other solutions you've considered

## 🏷️ Release Process

### Version Numbering

We follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

### Release Checklist

- [ ] All tests pass
- [ ] Documentation updated
- [ ] Version bumped
- [ ] Changelog updated
- [ ] Release notes prepared

## 🤝 Community Guidelines

### Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow the project's coding standards

### Getting Help

- **GitHub Issues**: For bugs and feature requests
- **Discussions**: For questions and general discussion
- **Discord**: For real-time chat (if available)

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to the Gods of Gaming NFT Marketplace! 🎮✨

