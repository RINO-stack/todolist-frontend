# Todo App Frontend

This is the **frontend** of a Todo Management application built with **React**, **React-Bootstrap**, and **Axios** for API communication. It provides user authentication (Sign In / Sign Up) and CRUD functionality for todos.

---

## Features

- **User Authentication**
  - Sign In
  - Sign Up
  - JWT token-based authentication
- **Todos Management**
  - Add new todos with title and description
  - Edit existing todos
  - Delete todos
  - Change todo status (Pending / Completed)
- **User-friendly UI**
  - SweetAlert2 for alerts (login/signup notifications)
  - Modal for editing todos

---

## Technologies Used

- **React** – Frontend library  
- **React Router DOM** – Routing between Sign In, Sign Up, and Landing page  
- **React-Bootstrap** – UI components and responsive design  
- **Axios** – API requests to backend  
- **SweetAlert2** – Elegant alert messages  
- **React Icons** – Icons for actions (Edit, Delete, Add)

---

## Project Structure

src/
├── components/
│ ├── Header.jsx
│ └── Footer.jsx
├── pages/
│ ├── SignIn.jsx
│ ├── SignUp.jsx
│ └── Landing.jsx
├── App.jsx
├── index.js
└── main.jsx

---

## Usage

Open the app in the browser.

Sign Up (if not registered) or Sign In.

On the Landing page:

Add a new todo using the form.

Edit a todo by clicking the Edit button.

Delete a todo using the Delete button.

Change status from Pending to Completed in the edit modal.

---

## License

This project is MIT Licensed.

---

## Author

**Rino Antony**

Email: rinoantony@gmail.com

GitHub: RINO_stack

---