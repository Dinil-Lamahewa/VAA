import React from 'react';
import './index.css';
import { render } from 'react-dom';
import { App } from './App';
// Check for dark mode before render to prevent flash
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (savedTheme === 'dark' || !savedTheme && prefersDark) {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}
render(<App />, document.getElementById('root'));