import React from 'react'
import { useTheme } from '../contexts/ThemeContext'

function ThemeToggle() {

    const { theme, toggleTheme } = useTheme()

    return (
        <button className="btn btn-primary" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
    )
}

export default ThemeToggle