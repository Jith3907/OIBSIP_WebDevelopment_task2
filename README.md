# Basic To-Do Web App

## Objective

Build a **simple, responsive To-Do web application** using **HTML, CSS, and Vanilla JavaScript** that:
- Lets users add, edit, complete, and delete tasks.
- Separates tasks into **Pending** and **Completed** sections.
- Automatically timestamps when tasks are **created** and **completed**.
- Persists all tasks using **localStorage** so they remain after page refresh.

## Steps Performed

1. **Set up project structure**
   - Created `index.html` for the main markup.
   - Created `style.css` for layout, styling, and responsive design.
   - Created `script.js` for all task logic and localStorage handling.

2. **Designed the UI**
   - Added a **header** describing the app.
   - Added a **task input area** with an input field and "Add" button.
   - Created two main sections: **Pending Tasks** and **Completed Tasks**, each with its own list container.
   - Styled the app with a **modern card-based layout**, clear typography, and mobile-friendly design.

3. **Implemented core functionality (JavaScript)**
   - Defined a `tasks` array with objects of the form  
     `{ id, text, status, createdAt, completedAt }`.
   - Implemented **Add Task**:
     - Reads text from the input.
     - Creates a new task with `status: "pending"` and `createdAt` timestamp.
     - Updates the in-memory array and saves to `localStorage`.
   - Implemented **Complete Task**:
     - Changes task `status` to `"completed"`.
     - Sets `completedAt` timestamp.
     - Moves the task to the Completed section on re-render.
   - Implemented **Edit Task**:
     - Replaces the task text with an inline input.
     - Saves the new value on Enter, blur, or cancels with Escape.
   - Implemented **Delete Task**:
     - Removes the task from the array and updates `localStorage`.
   - Implemented **Rendering**:
     - Dynamically rebuilds the Pending and Completed lists from the `tasks` array.
     - Applies different styles for completed tasks (e.g., strike-through text).

4. **Added persistence with localStorage**
   - On load, `script.js` reads the stored tasks from `localStorage` (if present).
   - After every change (add, edit, complete, delete), the tasks array is saved back to `localStorage`.

5. **Ensured responsiveness**
   - Used CSS grid and flexbox to adapt layout between desktop and mobile.
   - Stacked sections vertically on smaller screens and adjusted paddings, sizes, and button layout.

## Tools Used

- **HTML5**: Page structure, semantic sections, and accessibility attributes.
- **CSS3**: Modern UI design, layout, styling, and responsive behavior.
- **Vanilla JavaScript (ES6+)**: Task management logic, DOM manipulation, and event handling.
- **Browser localStorage**: Client-side data persistence for tasks.
- **Web browser dev tools**: For testing and verifying behavior in the UI.

## Outcome

- A **fully functional To-Do web app** that:
  - Allows users to **add, edit, complete, and delete** tasks.
  - Clearly separates **Pending** and **Completed** tasks in visually distinct sections.
  - Shows **timestamps** for when tasks were created and completed.
  - Automatically **persists data** using `localStorage`, so tasks remain after refreshing or closing the tab.
- The app is **responsive**, has a **clean modern design**, and is implemented with **modular, readable HTML/CSS/JS** in separate files.

