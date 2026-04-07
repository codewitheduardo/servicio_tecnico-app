# 📱 Technical Service App

A **cross-platform** mobile application developed with **Expo (React Native)** for managing **technical services and budgets**, connected to a **REST API** as the backend.

It is designed for technicians or small businesses that provide services such as installation and maintenance of **security cameras, kits, DVRs, and wiring**, allowing them to manage everything from their mobile device.

---

## 🧩 Description

**Technical Service App** is an application built with **TypeScript** and **Expo** that allows users to:

- 📋 List budgets retrieved from a **REST API**
- ➕ Create new budgets
- 🔍 View the details of each budget
- 🗓 Manage work dates and statuses
- 📦 Manage associated products
- 🌙 Use a **dark mode** interface
- 📲 Run on **Android** (compatible with iOS)

The app works as a **mobile client**, separating frontend and backend while applying good architectural practices.

---

## 🧰 Technologies Used

- React Native
- Expo
- Expo Router
- TypeScript
- REST API
- Android
- React Hooks
- Reusable components

---

## 🔌 API Communication

The application consumes an external **REST API** to:

- Retrieve budget lists
- Fetch details by ID
- Create new records
- Keep information centralized

Communication is handled through **HTTP requests (GET / POST)**, enabling a decoupled and scalable architecture.

---

## 🚀 Getting Started

These instructions will help you run the project in your local environment or on an emulator.

---

## 📋 Prerequisites

Before starting, make sure you have installed:

- **Node.js** (v16 or later)
- **npm** or **yarn**
- **Expo CLI**

  ```bash
  npm install -g expo-cli
  ```

> It is necessary to have the **.NET SDK** installed.

---

## 🔧 Installation

1. Clone the repository:

```bash
git clone https://github.com/codewitheduardo/servicio-tecnico-app.git
cd servicio-tecnico-app
```

2. Install dependencies:

```bash
npm install
```

3. Run the application:

```bash
npx expo start
```

4. Open it on:
- Android emulator
- Physical device with Expo Go

---

## 🚧 Project Status

🟢 **Active**

Functional project under active development, focused on good practices, decoupled architecture, and scalability.

---

## ✍️ Author

**Eduardo Monzón**  
GitHub: https://github.com/codewitheduardo
