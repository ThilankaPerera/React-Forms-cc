import React from 'react';
import { createRoot } from 'react-dom/client';
import ExpenseForm from './components/ExpenseForm';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <ExpenseForm />
  </React.StrictMode>
);
