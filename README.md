# Nexus Graph - App-Module Dependency Visualizer

A modern web application built with React, Vite, and React Flow to visualize Many-to-Many relationships between Applications and Modules.

## 🚀 Features

- **Interactive Dependency Graph**: Visualizes "Consumers" (Apps) and "Providers" (Modules) as nodes in a network.
- **Impact Analysis**:
    - **Search**: Quickly find Apps or Modules by name or ID.
    - **Filtering**: Selecting a node isolates its direct connections, allowing you to instantly see dependencies or downstream impacts (e.g., "Which apps will break if I update this module?").
- **Rich Interaction**:
    - **Hover Tooltips**: View detailed descriptions and metadata for each node on hover.
    - **Drag & Zoom**: Fully interactive canvas.
- **Modern UI**:
    - **Light Theme**: Clean, professional White & Blue aesthetic.
    - **Responsive Design**: Sidebar + Main Content layout.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Visualization**: [React Flow](https://reactflow.dev/) (v11)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v3)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)

### Installation

1. Clone the repository (or navigate to the project folder):
   ```bash
   cd react-flow
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173` (or the URL shown in the terminal).

## 📁 Project Structure

```
src/
├── components/
│   ├── CustomNode.jsx       # Custom graph node with hover tooltip
│   └── DependencyGraph.jsx  # Wrapper for React Flow instance
├── data/
│   └── mockData.js          # Mock Apps, Modules, and Relationships
├── App.jsx                  # Main Layout, Search Logic, and Filter Helpers
├── index.css                # Global styles & Tailwind directives
└── main.jsx                 # Entry point
```

## 🔍 How to Use

1. **View the Graph**: The default view shows all Apps and Modules connected by lines.
2. **Search**: Use the search bar in the sidebar to filter the list of nodes.
3. **Filter by Node**: Click on any item in the sidebar list (or search result) to "Select" it.
    - The graph will update to show **only** that node and its direct connections.
    - Use this to answer questions like *"What dependencies does the E-Commerce App have?"* or *"Who is using the Auth Module?"*
4. **Hover**: Hover over a node in the graph to read its description.
