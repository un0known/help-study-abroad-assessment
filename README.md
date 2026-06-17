# Admin Dashboard

A modern Admin Dashboard built with Next.js, TypeScript, Material UI, Zustand, and NextAuth. This application provides authentication, user management, and product management features using the DummyJSON API.

## Features

### Authentication

* Login with NextAuth Credentials Provider
* Protected Routes
* Session Management
* Authentication State Management with Zustand

### Users Module

* View Users List
* Search Users
* Pagination
* User Detail Page

### Products Module

* View Products List
* Search Products
* Category Filtering
* Pagination
* Product Detail Page

### State Management

* Zustand for Global State Management
* Auth Store
* User Store
* Product Store

### Performance Optimizations

* Client-side caching using Zustand
* useMemo
* useCallback
* React.memo

## Tech Stack

* Next.js 15
* TypeScript
* Material UI (MUI)
* NextAuth
* Zustand
* DummyJSON API

## Project Structure

```bash
src/
├── app/
│   ├── login/
│   ├── dashboard/
│   ├── users/
│   └── products/
│
├── components/
│   ├── ProtectedRoute.tsx
│   └── ProductCard.tsx
│
├── store/
│   ├── authStore.ts
│   ├── userStore.ts
│   └── productStore.ts
│
└── app/api/auth/[...nextauth]/
```

## Installation

1. Clone the repository

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
npm install
```

3. Create environment file

```env
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=http://localhost:3000
```

4. Run development server

```bash
npm run dev
```

5. Open

```bash
http://localhost:3000
```

## Demo Credentials

```txt
Username: emilys
Password: emilyspass
```

## API Source

DummyJSON API

* Authentication: https://dummyjson.com/auth/login
* Users: https://dummyjson.com/users
* Products: https://dummyjson.com/products

## Author

Developed as part of a Frontend Developer Assessment using Next.js, TypeScript, Material UI, Zustand, and NextAuth.
