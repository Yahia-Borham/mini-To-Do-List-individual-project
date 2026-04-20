# Mini To-Do List Manager

## 📋 Project Overview

**Project Type:** Frontend  
**Tech Stack:** React + Vite + Tailwind CSS

A lightweight project and task management application built with React. This is a single-page application designed to help users organize their projects and tasks efficiently.

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Yahia_borham/mini-To-Do-List-individual-project.git
   cd mini-To-Do-List-individual-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

### Dependencies
- **React** (v19.2.3) - JavaScript library for building UI components
- **React DOM** (v19.2.3) - React rendering library for the browser
- **Vite** (v4.4.5) - Fast build tool and development server
- **Tailwind CSS** (v3.3.3) - Utility-first CSS framework
- **gh-pages** (v6.3.0) - GitHub Pages deployment tool

---

## 📊 Project Status

**Status:** Active Development  
**Version:** 0.0.0

This is an individual learning project demonstrating React fundamentals including component composition, state management, and event handling. The application provides a simple interface for users to create projects, add descriptions and due dates, and manage associated tasks.

---

## 🎯 Main Functionality

### Core Features
- **Project Creation** - Users can create new projects with title, description, and due date
- **Project Management** - View, select, and delete projects
- **Task Management** - Add and manage tasks within each project
- **Dynamic UI** - Responsive interface that adapts to user interactions

### Project Structure
```
src/
├── App.jsx                    # Main component - handles state and navigation
├── main.jsx                   # React entry point
├── index.css                  # Global styles
├── Components/
│   ├── Starter.jsx            # Welcome/empty state component
│   ├── Create_Project.jsx     # Project creation form
│   └── Fill_Project.jsx       # Project details and task management
└── assets/                    # Static assets
```

### Component Architecture
- **App.jsx** - Main application component managing global state and component visibility
- **Starter** - Displays welcome screen when no project is selected
- **Create_Project** - Form for inputting project details (title, description, due date)
- **Fill_Project** - Displays project tasks and allows task management

---

## 🛠️ Technologies & Skills

### Languages & Frameworks
- **JavaScript (ES6+)** - Core programming language
- **React** - Frontend library for component-based UI
- **JSX** - React syntax extension for HTML-like code

### Build & Development Tools
- **Vite** - Modern build tool for fast development and optimized production builds
- **Tailwind CSS** - CSS framework for styling
- **PostCSS** - CSS transformation tool
- **ESLint** - Code quality and consistency linting

### Key Concepts & Skills
- **Component-Based Architecture** - Reusable UI components
- **React Hooks** - useState for state management, useRef for direct DOM references
- **State Management** - Managing application state with React Context
- **Event Handling** - User interaction handling with onClick and onChange
- **Conditional Rendering** - Dynamic component visibility based on state
- **Form Handling** - Input validation and form submission
- **Responsive Design** - Mobile-friendly UI with Tailwind CSS

---

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint code quality checks
- `npm run deploy` - Deploy to GitHub Pages

---

## 📦 Browser Support

Works on all modern browsers that support ES6+ JavaScript and React 19.

---

## 🤝 Contributing

This is an individual project. Feel free to fork and customize it for your needs.

---

## 📄 License

This project is private and for educational purposes.

---

## 📧 Contact

**Repository:** [GitHub](https://github.com/Yahia_borham/mini-To-Do-List-individual-project/)  
**Demo:** [Live Demo](https://Yahia_borham.githup.io/mini-To-Do-List-individual-project/)
