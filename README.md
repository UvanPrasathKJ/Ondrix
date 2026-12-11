# 🔐 Ondrix – Interactive Secure Communication & Network Simulation Platform

**Connect privately. Visualize networks. Explore digital communication.**

## 🚀 Overview

Ondrix is a React-based interactive web application that brings together a chat interface, network visualization, and communication management tools in a unified dashboard.

The project is designed around the concept of secure digital communication, providing an interactive environment where users can explore messaging interfaces and visualize how information travels through network routes.

Built with React and modern JavaScript libraries, Ondrix combines an interactive user interface, animated network visualizations, and browser-based data management to create a multi-screen application.

## ✨ Key Features

### 💬 Secure Chat Interface
- Interactive messaging interface with message sending and replies.
- Search through conversations.
- Copy, pin, and delete messages.
- Typing indicator with simulated responses.
- Organized conversation experience.

### 🌐 Network Routing Simulator
- Visual representation of communication routes.
- Source and destination nodes.
- Dynamically generated relay nodes.
- Adjustable hop count to explore different routes.
- Simulated network latency information.
- Interactive network visualization using React Flow.

### 📊 Dashboard
- Centralized application overview.
- Navigation to different application modules.
- Organized interface for accessing communication and network tools.

### 📜 Route History
- View previously generated network routes.
- Maintain a history of simulated routing activities.
- Store route history locally in the browser.

### ⚙️ Settings Management
- Customize application preferences.
- Update interface appearance dynamically.
- Manage multiple settings through a centralized settings context.
- Preserve preferences using browser local storage.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend Framework | React 19 |
| Programming Language | JavaScript |
| Build Tool | Vite |
| Routing | React Router |
| Network Visualization | React Flow |
| Animations | Framer Motion |
| Styling | CSS3 |
| State Management | React Hooks, Context API |
| Browser Storage | LocalStorage |
| API Client | Axios (installed for potential future integration) |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

Ondrix follows a component-based frontend architecture.

The application separates its major functionalities into independent modules, making the interface easier to maintain and extend.

### Application Workflow

1. The user accesses the application through the React interface.
2. React Router handles navigation between application modules.
3. React components manage interactions and application state.
4. The Secure Chat module handles message interactions and simulated replies.
5. The Network Routing Simulator generates relay paths and visualizes them using React Flow.
6. Settings and route history are maintained using browser LocalStorage.
7. Framer Motion provides animations and interactive transitions.

### Architecture Diagram

```text
                USER
                  |
                  v
          REACT APPLICATION
                  |
          REACT ROUTER
                  |
        +---------+----------+
        |         |          |
        v         v          v
    DASHBOARD  SECURE CHAT  SETTINGS
        |         |          |
        |         v          |
        |    MESSAGE STATE   |
        |                    |
        v                    v
    NETWORK              SETTINGS
    SIMULATOR             CONTEXT
        |                    |
        v                    v
    REACT FLOW           LOCAL STORAGE
        |
        v
   ROUTE HISTORY
        |
        v
   LOCAL STORAGE

```

## 🧭 Application Modules

| Module | Description |
|---|---|
| Dashboard | Main application overview and navigation |
| Secure Chat | Interactive messaging and conversation management |
| Network Routing Simulator | Visualizes simulated communication paths |
| Route History | Displays previously generated routes |
| Settings | Manages application preferences and appearance |

## 🌐 Network Routing Visualization

One of the central components of Ondrix is its interactive network routing simulator.

The simulator represents a communication path between a source and destination through intermediate relay nodes.

### Example Route

```text
        Ghost_41
            |
            v
         Gateway
            |
            v
       Relay Node 1
            |
            v
       Relay Node 2
            |
            v
       Relay Node 3
            |
            v
         Nova_88
```

### Simulator Capabilities

- Visualizes source, relay, and destination nodes.
- Generates different relay configurations.
- Allows hop count adjustment.
- Displays simulated route information.
- Uses animated connections to illustrate the communication path.

React Flow is used to create the interactive node-based network diagram, while Framer Motion enhances the application's visual experience.

## 💾 Data Management

Ondrix uses browser-based storage to maintain selected application information.

- **Route History:** Stores previously generated route information.
- **Application Settings:** Saves user preferences between browser sessions.
- **React State:** Manages interactive components and application updates.
- **Context API:** Shares settings across different components.

The application currently operates without a connected backend or external database.

## 📁 Project Structure

```text
Ondrix/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │
│   ├── pages/
│   │   ├── Dashboard
│   │   ├── SecureChat
│   │   ├── NetworkSimulator
│   │   ├── RouteHistory
│   │   └── Settings
│   │
│   ├── context/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── vite.config.js
├── index.html
└── README.md
```

*Note: The structure above represents the logical organization of the application. Adjust directory names to match the actual repository.*

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/Ondrix.git
```

Navigate to the project directory:

```bash
cd Ondrix
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

### 4. Access the Application

Open your browser and visit:

```text
http://localhost:5173
```

The Ondrix application will now be available locally.

## 🎯 Learning Outcomes

Developing Ondrix helped me explore:

- Building multi-page applications using React.
- Creating reusable components and managing application state.
- Implementing client-side navigation using React Router.
- Visualizing network structures using React Flow.
- Creating interactive animations using Framer Motion.
- Managing shared preferences using React Context API.
- Working with browser LocalStorage for data persistence.
- Organizing a frontend application into independent functional modules.

## 🔮 Future Enhancements

- Spring Boot backend integration.
- Real-time communication using WebSockets.
- User authentication and authorization.
- Database integration for persistent conversations and route history.
- Actual network routing algorithms.
- End-to-end encryption for private messaging.
- Real network monitoring and performance metrics.

## 👨‍💻 Developer

**UVAN PRASATH K J**

GitHub: https://github.com/UvanPrasathKJ

---

*Ondrix – Bringing communication interfaces and network visualization together in one interactive workspace.*

⭐ If you find this project interesting, consider giving the repository a star!
