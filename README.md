# 🚀 Task Manager API - Node.js Fundamentals

A robust API for task management (CRUD) developed during the Node.js fundamentals module. This project focuses on understanding how Node.js handles requests, native routing, and primarily the power of **Streams** for data processing.

## 💻 About the Project

The goal of this project is to manage tasks, allowing for the creation, listing, updating, and deletion of records.

The key highlight is the **Bulk Import via CSV**, where we applied the concepts of _Readable Streams_ and _Async Iterators_ to process large volumes of data efficiently, without overloading the server's memory.

## 🛠️ Technologies

- **Node.js** (Native, no frameworks like Express)
- **csv-parse** (For data stream manipulation)
- **UUID** (For unique record identification)

## ✨ Features

- [x] **Task Creation**: Sending `title` and `description`.
- [x] **Listing**: Search all tasks or filter by title/description via _Query Parameters_.
- [x] **Partial Update**: Modify specific data via the `PUT` route.
- [x] **Removal**: Physical deletion of tasks by ID.
- [x] **Status**: Toggle completion status via the `PATCH` route.
- [x] **Mass Import**: Dedicated script for reading `.csv` files using Streams.

## 🚀 How to Run

1. Clone the repository:

   ```bash
   git clone [https://github.com/Ana678/tasks-api-node.git](https://github.com/Ana678/tasks-api-node.git)
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm run dev
   ```

4. To import the CSV file:
   ```bash
   # With the server running, execute:
   node streams/import-csv.js
   ```

## 📂 API Routes

| Method   | Route                 | Description               |
| :------- | :-------------------- | :------------------------ |
| `GET`    | `/tasks`              | Lists all tasks           |
| `POST`   | `/tasks`              | Creates a new task        |
| `PUT`    | `/tasks/:id`          | Updates a task            |
| `DELETE` | `/tasks/:id`          | Removes a task            |
| `PATCH`  | `/tasks/:id/complete` | Toggles completion status |

---

Developed by Ana Carolina

```

```
