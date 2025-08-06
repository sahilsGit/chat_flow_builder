# Chatbot Flow Builder

A React-based chatbot flow builder application built with React Flow, allowing users to create and manage conversational flows through a visual interface.

## 🚀 Live Demo

[View Live Demo](https://chat-flow-builder-murex.vercel.app/)

## ✨ Features

### Core Functionality

- **Visual Flow Builder**: Drag-and-drop interface for creating chatbot flows
- **Text Message Nodes**: Support for text-based conversation nodes
- **Node Connections**: Connect nodes with directed edges to define conversation flow
- **Extensible Architecture**: Designed to easily add new node types in the future

### User Interface

- **Nodes Panel**: Drag and drop nodes from a side panel
- **Settings Panel**: Edit selected node properties with real-time updates
- **Flow Controls**: Save, clear, and manage flow state
- **Responsive Design**: Works on desktop and tablet devices
- **Dark/Light Theme**: Built-in theme switching support

### Flow Management

- **Save Functionality**: Persist flows to local storage
- **Auto-load**: Automatically loads previously saved flows
- **Validation**: Comprehensive flow validation before saving
- **Error Handling**: User-friendly error messages and validation

### Flow Rules & Validation

- **Source Handle Restriction**: Each node can only have one outgoing connection
- **Target Handle Flexibility**: Nodes can accept multiple incoming connections
- **Orphan Node Detection**: Validation prevents saving flows with multiple unconnected starting nodes
- **Empty Message Detection**: Prevents saving nodes with empty text content

## 🛠️ Technical Stack

- **Frontend Framework**: React 19.1.0
- **Flow Library**: @xyflow/react 12.8.2
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.6
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Package Manager**: pnpm

## 📁 Project Structure

```
src/
├── components/
│   ├── flow/
│   │   ├── FlowBuilder.jsx          # Main flow builder component
│   │   ├── NodesPanel.jsx           # Side panel for available nodes
│   │   ├── SettingsPanel.jsx        # Settings panel for selected nodes
│   │   └── nodes/
│   │       └── TextNode.jsx         # Text message node component
│   ├── providers/
│   │   └── theme-provider.jsx       # Theme context provider
│   └── ui/                          # Reusable UI components
├── pages/
│   └── CreateFlow.jsx               # Main page component
└── lib/
    └── utils.js                     # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16.x or higher
- pnpm (recommended) or npm

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd chat_flow
```

2. Install dependencies

```bash
pnpm install
```

3. Start the development server

```bash
pnpm dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📖 Usage

### Creating a Flow

1. **Add Nodes**: Drag "Message" nodes from the Nodes Panel to the canvas
2. **Connect Nodes**: Drag from a node's output handle (bottom) to another node's input handle (top)
3. **Edit Content**: Click on any node to open the Settings Panel and edit the message text
4. **Save Flow**: Click "Save Flow" to persist your changes

### Flow Rules

- Each source handle can only connect to one target
- Target handles can accept multiple connections
- At most one node can be without incoming connections (starting point)
- All nodes must have non-empty message text to save

### Keyboard Shortcuts

- **Delete/Backspace**: Remove selected nodes or edges
- **Click empty space**: Deselect all nodes

## 🎯 Future Enhancements

### Planned Node Types

- **Conditional Nodes**: Branch flows based on user input
- **API Integration Nodes**: Connect to external services
- **User Input Nodes**: Collect information from users
- **Delay Nodes**: Add timing to conversations
- **Action Nodes**: Trigger external actions

### Additional Features

- **Flow Templates**: Pre-built flow templates
- **Export/Import**: Share flows between users
- **Flow Testing**: Test conversation flows before deployment
- **Analytics Integration**: Track flow performance
- **Multi-language Support**: Internationalization

## 🔧 Configuration

The application uses several configuration files:

- **vite.config.js**: Build tool configuration
- **tailwind.config.js**: Styling configuration
- **components.json**: UI component configuration

## 🧪 Development

### Adding New Node Types

1. Create a new node component in `src/components/flow/nodes/`
2. Register the node type in `FlowBuilder.jsx`
3. Add the node to the `NodesPanel.jsx`
4. Update any validation logic as needed

### Customizing Styles

The application uses Tailwind CSS with a custom design system. Modify the theme in your tailwind configuration or update the CSS custom properties.
