import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Login from './components/Login.jsx';
import Home from './components/Home.jsx';
import Register from './components/Register.jsx';
import AddExpenseForm from './components/AddExpenseForm.jsx';
import EditExpenseForm from './components/EditExpenseForm.jsx';
import Dashboard from './components/Dashboard.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home></Home>
  },
  {
    path: '/login',
    element: <Login></Login>
  },
  {
    path: '/register',
    element: <Register></Register>
  },
  {
    path: '/add-expense',
    element: <AddExpenseForm></AddExpenseForm>
  },
  {
    path: '/edit/:id',
    element: <EditExpenseForm></EditExpenseForm>
  },
  {
    path: '/dashboard',
    element: <Dashboard></Dashboard>
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
