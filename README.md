# Recursive Logic Engine

A React-based web application for creating, visualizing, and managing logic flows using a graph structure. This tool allows users to build hierarchical decision trees or workflows with nodes representing conditions, detect cycles to prevent infinite loops, and simulate logic execution.

## Features

- **Node Management**: Add child nodes, edit conditions, and link nodes for complex flows.
- **Cycle Detection**: Uses Depth-First Search (DFS) to identify and highlight cycles in the graph.
- **Interactive UI**: Clean, responsive interface built with Tailwind CSS.
- **Type-Safe**: Fully typed with TypeScript for all data structures (Nodes, Graphs).
- **State Management**: Demonstrates complex, non-linear state handling in React.

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Utilities**: UUID for unique node IDs
- **Linting**: ESLint

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/MaheshVankar/Recursive-Logic-Engine.git
   cd Recursive-Logic-Engine
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Usage

- Start with the root node and add child nodes using the "Add Child" button.
- Edit node conditions in the input fields.
- Link nodes using the dropdown to create non-hierarchical connections.
- The app detects cycles automatically and disables simulation if any are found.
- Use the "Simulate Logic" button (currently a placeholder) once the graph is cycle-free.

## Project Structure

```
src/
├── components/
│   └── NodeCard.tsx      # Individual node component
├── hooks/
│   └── useGraph.ts       # Graph state management hook
├── utils/
│   └── graph.ts          # Cycle detection utility
├── types.ts              # TypeScript type definitions
├── App.tsx               # Main app component
└── main.tsx              # Entry point
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
