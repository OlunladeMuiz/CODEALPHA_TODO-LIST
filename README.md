# To-Do List Web Application

## Overview
A modern, responsive, and accessible To-Do List web app built with HTML5, CSS3, and JavaScript. This project demonstrates best practices in frontend development, state management, UI rendering, and persistent storage. Designed for clarity, maintainability, and scalability, it is suitable for both personal productivity and as a professional portfolio piece.

## Features
- Add, edit, delete, and mark tasks as completed
- Inline editing for tasks
- Responsive layout for desktop and mobile
- Accessible color contrast and ARIA labels
- Persistent storage using localStorage
- Clean, modular code structure
- Modern UI with minimal, professional styling

## Technologies Used
- HTML5 for semantic structure
- CSS3 for modern, responsive styling
- JavaScript (ES6+) for state management and UI logic

## Project Structure
```
index.html
css/
  style.css
js/
  script.js
README.md
```

## JavaScript Architecture & Functionality

### State Management
- All tasks are stored in a single array (`tasks`), each as an object with `id`, `text`, and `completed` properties.
- The array is the source of truth for all CRUD operations.

### Persistence
- Tasks are saved to localStorage after every state change (add, edit, delete, toggle).
- On page load, tasks are loaded from localStorage to initialize the app state.

### UI Rendering
- The `renderTasks()` function dynamically updates the task list in the DOM based on the current state.
- Each task is rendered with a checkbox, text, edit, and delete buttons.
- Completed tasks are styled with muted color and line-through.

### Event Handling
- Form submission is handled with `event.preventDefault()` to avoid page reloads.
- Event listeners are attached for adding, editing, deleting, and toggling tasks.
- Inline editing is supported: clicking "Edit" replaces the task text with an input, saving on blur or Enter, canceling on Escape.

### Accessibility
- All interactive elements have ARIA labels and proper focus states.
- Color contrast and keyboard navigation are ensured.

### Code Quality
- Functions are modular and single-responsibility.
- State manipulation and UI rendering are separated for maintainability.
- Error handling is implemented for localStorage parsing.
- Responsive design is achieved with media queries.

## Getting Started
1. Clone the repository or download the project files.
2. Open `index.html` in your browser.
3. All functionality works out-of-the-box; no build tools required.

## Example Code Snippet
```javascript
// Add a new task
function addTask(text) {
  const task = {
    id: generateId(),
    text,
    completed: false
  };
  tasks.push(task);
  saveTasks();
  return task;
}
```

## Why This Project?
This To-Do List app is designed to showcase:
- Real-world frontend engineering skills
- Clean code and scalable architecture
- User-centric design and accessibility
- Industry standards for state-driven UI

## License
This project is open source and available under the MIT License.

---

**Built with passion for productivity and code excellencefor the CodeAlpha internship**
