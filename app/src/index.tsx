// src/index.tsx
import React from 'react'
import './index.css'
import { createRoot } from 'react-dom/client'
import { App } from './App'

// keep your theme pre-check to avoid flash
const savedTheme = localStorage.getItem('theme')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}

const container = document.getElementById('root')!
createRoot(container).render(<App />)
