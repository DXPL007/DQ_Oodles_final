# Component Build System

A build system that generates JavaScript bundles and component-specific CSS files from React components.

## Features

- **Dual Build Modes**: External (lightweight) and Standalone (self-contained)
- **Component-Specific CSS**: Each component gets its own minimal CSS file
- **Automatic Discovery**: Finds all `.jsx` files in `templates/` directory
- **Tailwind Optimization**: Only includes CSS classes actually used by each component

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Add your components** to `templates/` directory following the structure:
   ```
   templates/
   ├── template1/
   │   ├── home/
   │   │   ├── Hero.jsx
   │   │   └── Services.jsx
   │   └── global/
   │       └── Footer.jsx
   └── styles.css
   ```

3. **Build everything**:
   ```bash
   npm run build
   ```

## Build Commands

- `npm run build` - Build both external and standalone modes
- `npm run build:external` - Build lightweight bundles (requires external React)
- `npm run build:standalone` - Build self-contained bundles (React included)
- `npm run dev` - Start development server

## Output Structure

### External Mode (`dist/external/`)
```
dist/external/template1/
├── home/
│   ├── Hero.bundle.js          ← Component JavaScript
│   ├── Hero.css                ← Component-specific CSS
│   ├── Services.bundle.js
│   └── Services.css
└── global/
    ├── Footer.bundle.js
    └── Footer.css
```

### Standalone Mode (`dist/standalone/`)
```
dist/standalone/template1/
├── home/
│   ├── Hero.standalone.bundle.js    ← Self-contained JavaScript
│   ├── Hero.standalone.css          ← Component-specific CSS
│   ├── Services.standalone.bundle.js
│   └── Services.standalone.css
└── global/
    ├── Footer.standalone.bundle.js
    └── Footer.standalone.css
```

## Usage Examples

### External Mode (for React projects)
```html
<!-- Load CSS -->
<link rel="stylesheet" href="./dist/external/template1/home/Hero.css">

<!-- Load JS -->
<script type="module">
  import Hero from './dist/external/template1/home/Hero.bundle.js';
  // React must be available globally or imported separately
</script>
```

### Standalone Mode (for any project)
```html
<!-- Load CSS -->
<link rel="stylesheet" href="./dist/standalone/template1/home/Hero.standalone.css">

<!-- Load JS -->
<script type="module">
  import Hero from './dist/standalone/template1/home/Hero.standalone.bundle.js';
  // No external dependencies needed
</script>
```

## Component Requirements

Components should:
- Import React
- Use default export
- Accept props with default values
- Use Tailwind CSS classes for styling

Example:
```jsx
import React from 'react';

const MyComponent = ({ title = "Default Title", className = "" }) => {
  return (
    <div className={`bg-blue-500 text-white p-4 ${className}`}>
      <h1 className="text-2xl font-bold">{title}</h1>
    </div>
  );
};

export default MyComponent;
```

## CSS Generation

The build system:
1. Extracts Tailwind classes from each component
2. Generates minimal CSS containing only used classes
3. Creates component-specific CSS files (typically 1-3KB each)
4. Excludes unused Tailwind utilities and base styles

## File Sizes

- **JavaScript**: 1-2KB (external), 50-100KB (standalone)
- **CSS**: 1-3KB per component (only used classes)

## Customization

- Add custom styles to `templates/styles.css`
- Modify Tailwind config in `tailwind.config.js`
- Adjust build settings in `vite.config.js`