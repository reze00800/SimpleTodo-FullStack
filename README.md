# SimpleTodo – Full Stack To-Do Application

## 📌 Description
SimpleTodo is a robust full-stack web application built to manage personal tasks securely.
The project demonstrates a **decoupled architecture** using a **React.js** frontend and an **ASP.NET Core Web API** backend, featuring secure **JWT Authentication** and **SQL Server** integration.

This project was developed as a learning project to understand RESTful API development, secure authentication flows, and frontend-backend integration.

---

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, Bootstrap, Axios
- **Backend:** ASP.NET Core Web API, C#
- **Database:** Microsoft SQL Server (MSSQL)
- **ORM:** Entity Framework Core (Code First)
- **Security:** JWT (JSON Web Tokens), BCrypt.Net
- **Tools:** Visual Studio, VS Code, Swagger UI

---

## ✨ Features
- User Registration and Secure Login
- JWT-based Authentication & Authorization
- View list of personal tasks (Protected Route)
- Add new tasks
- Delete completed tasks
- Users can only access their own data

---

## 🧩 Project Structure

    SimpleTodo-FullStack
    │
    ├── SimpleTodo (Backend)
    │   ├── Controllers
    │   │   ├── AuthController.cs
    │   │   └── TodoController.cs
    │   │
    │   ├── Models
    │   │   ├── User.cs
    │   │   ├── TodoItem.cs
    │   │   └── AuthDtos.cs
    │   │
    │   └── Data
    │       └── AppDbContext.cs
    │
    └── simple-todo-client (Frontend)
        ├── src
        │   ├── Login.jsx
        │   ├── TodoApp.jsx
        │   └── App.jsx
        │
        └── package.json

---

## ⚙️ How to Run the Project
1. Clone the repository  

   git clone https://github.com/reze00800/SimpleTodo-FullStack.git

2. **Backend Setup:**
   * Open the `SimpleTodo` folder in **Visual Studio**.
   * Update the connection string in `appsettings.json` if needed.
   * Run the following commands in **Package Manager Console**:
     
     Update-Database
     
   * Press **F5** to start the API.

3. **Frontend Setup:**
   * Open the `simple-todo-client` folder in **VS Code**.
   * Open a terminal and run:
     
     npm install
     npm run dev
     
   * Open the localhost link provided in the terminal.

---

## 📌 Note
This project is created for learning and practice purposes.
