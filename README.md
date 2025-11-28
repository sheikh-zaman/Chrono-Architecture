# Chrono-Architecture

**Architecture Beyond Time** - A single-page landing page showcasing the concept of temporal architecture, where spaces can be designed to manipulate how time flows and feels within built environments.

## 📋 Project Overview

Chrono-Architecture is an innovative landing page that presents the concept of temporal architecture - a revolutionary approach to designing spaces that can control and manipulate the perception of time. The project demonstrates how architectural design can influence how occupants experience time, from creating slow, reflective zones to fast-paced productivity areas.

The landing page features an interactive temporal manipulation demo, a space-time configurator tool, and showcases three core features of temporal architecture. It's built as a modern, responsive single-page application with smooth animations and an intuitive user interface.

## ✨ Features

- **Interactive Temporal Manipulation Demo**
  - Real-time time flow speed control with visual feedback
  - Animated particle system that responds to time speed changes
  - Color-coded visualization (green for slow, orange for fast, blue for normal)

- **Space-Time Configurator**
  - Modal-based configuration tool
  - Multiple space type options (Office, Residential, Retail, Wellness)
  - Adjustable temporal settings:
    - Base Time Flow (0.5x - 2x)
    - Time Variation Zones (0% - 100%)
    - Circadian Alignment (0% - 100%)
  - Live preview visualization with dynamic zone representation

- **Core Feature Showcases**
  - **Perceived Time Control**: Manipulate how occupants experience time within spaces
  - **Temporal Zoning**: Design distinct time zones within a single building
  - **Chronological Well-being Optimization**: Enhance occupant well-being through intelligent time manipulation

- **Modern UI/UX**
  - Responsive design for all device sizes
  - Smooth animations and transitions
  - Dark theme with gradient backgrounds
  - Custom SVG logo with animated elements
  - Interactive hover effects and visual feedback

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: 
  - CSS Variables for theming
  - Advanced animations and keyframes
  - Gradient backgrounds and effects
  - Flexbox and Grid layouts
  - Responsive design with media queries
- **JavaScript (Vanilla)**: 
  - DOM manipulation
  - Event handling
  - Dynamic style updates
  - Modal management
- **Bootstrap 5.3.0**: 
  - Grid system
  - Modal components
  - Utility classes
- **SVG**: Custom graphics and animations for logos and icons

## 📁 Project Structure

```
Chrono-Architecture/
│
├── index.html          # Main HTML file with all page content
├── styles.css          # All CSS styles, animations, and responsive design
├── script.js           # JavaScript functionality for interactivity
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Contains the complete page structure including:
  - Top bar with tagline
  - Header with animated logo
  - Hero section with title and temporal demo
  - Features section
  - Space-Time Configurator modal
  - Footer with copyright

- **styles.css**: Comprehensive styling including:
  - CSS custom properties (variables) for theming
  - Component-specific styles
  - Animations and transitions
  - Responsive breakpoints
  - Modal and interactive element styles

- **script.js**: JavaScript functionality for:
  - Temporal demo initialization and control
  - Configurator modal management
  - Preview visualization updates
  - Configuration saving
  - Smooth scrolling

## 🚀 Setup Instructions

### Prerequisites

No special prerequisites required! This is a static website that runs entirely in the browser.

### Installation

1. **Clone or download** the project files to your local machine

2. **Navigate** to the project directory:
   ```bash
   cd Chrono-Architecture
   ```

3. **Open the website** using one of these methods:

   **Option 1: Direct File Opening**
   - Simply double-click `index.html` to open it in your default web browser
   - Note: Some features may be limited when opening directly (file:// protocol)

   **Option 2: Local Server (Recommended)**
   - Using Python 3:
     ```bash
     python -m http.server 8000
     ```
   - Using Node.js (with http-server):
     ```bash
     npx http-server -p 8000
     ```
   - Using PHP:
     ```bash
     php -S localhost:8000
     ```
   - Then open `http://localhost:8000` in your browser

   **Option 3: VS Code Live Server**
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"

### Usage

- The page loads automatically with the temporal demo active
- Use the slider in the hero section to adjust time flow speed
- Click "Configure Your Space-Time" to open the configurator modal
- Adjust settings in the modal to see real-time preview updates
- Click "Save Configuration" to save your settings (currently logs to console)

## 🎯 Intended Use

This project is designed for:

- **Demo Purposes**: Showcase the concept of temporal architecture
- **Instructional Use**: Learn about modern web development techniques, animations, and interactive UI design
- **Personal Projects**: Use as a starting point for your own landing pages or architectural concept presentations
- **Portfolio**: Display as a portfolio piece demonstrating front-end development skills

### Important Notes

- This is a **front-end demonstration** - the configuration saving feature currently only logs to the console
- For production use, you would need to integrate with a backend API
- The temporal architecture concept is conceptual - this is a design/UI demonstration

## 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://rivertheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

---

**Developed by [RiverTheme](https://rivertheme.com/)**

© 2025 Chrono-Architecture