import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon, Menu, X, BookOpen } from 'lucide-react';
import Logo from '../../../components/Logo';

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    };

    const navLinks = [
        { to: "/", label: "Home" },
        { to: "/books", label: "Books" },
        { to: "/dashboard", label: "Dashboard" },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full bg-base-100/80 backdrop-blur-lg border-b border-base-200">
            <div className="container mx-auto px-6 flex justify-between items-center h-18">

                {/* Logo */}
                <Link to="/" className="flex-shrink-0">
                    <Logo theme={theme} />
                </Link>

                {/* Desktop nav links */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                                ${isActive
                                    ? "bg-primary/10 text-primary font-semibold"
                                    : "text-base-content/70 hover:text-base-content hover:bg-base-200"
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </div>

                {/* Right side actions */}
                <div className="hidden md:flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        className="btn btn-ghost btn-circle btn-sm text-base-content/70 hover:text-base-content"
                        aria-label="Toggle theme"
                    >
                        {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
                    </button>

                    <div className="w-px h-5 bg-base-300 mx-1" />

                    <Link
                        to="/login"
                        className="btn btn-ghost btn-sm font-medium text-base-content/80 hover:text-base-content"
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
                        className="btn btn-primary btn-sm px-5 font-medium shadow-sm"
                    >
                        Register
                    </Link>
                </div>

                {/* Mobile: theme + hamburger */}
                <div className="md:hidden flex items-center gap-1">
                    <button
                        onClick={toggleTheme}
                        className="btn btn-ghost btn-circle btn-sm"
                        aria-label="Toggle theme"
                    >
                        {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
                    </button>
                    <button
                        className="btn btn-ghost btn-circle btn-sm"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown */}
            {isOpen && (
                <div className="md:hidden px-4 pb-5 pt-2 bg-base-100 border-b border-base-200 flex flex-col gap-1">
                    {navLinks.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                                ${isActive
                                    ? "bg-primary/10 text-primary font-semibold"
                                    : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                    <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-base-200">
                        <Link
                            to="/login"
                            onClick={() => setIsOpen(false)}
                            className="btn btn-outline btn-sm font-medium"
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            onClick={() => setIsOpen(false)}
                            className="btn btn-primary btn-sm font-medium"
                        >
                            Register
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default NavBar;