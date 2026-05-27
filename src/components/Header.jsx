import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Header.css";

export function Header() {
    const { isAuthenticated, user, logout } = useAuth();

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="header-logo">
                    <h1>BlogHub</h1>
                </Link>
                <nav className="header-nav">
                    <Link to="/" className="nav-link">Home</Link>

                    {isAuthenticated ? (
                        <>
                            <Link to="/create" className="nav-link create-btn">
                                Create Post
                            </Link>
                            <div className="user-menu">
                                <div className="user-avatar">
                                    {user?.username?.charAt(0).toUpperCase() || "U"}
                                </div>
                                <div className="user-dropdown">
                                    <Link to="/profile" className="dropdown-item">
                                        👤 My Profile
                                    </Link>
                                    <Link to="/my-posts" className="dropdown-item">
                                        📝 My Posts
                                    </Link>
                                    <button
                                        className="dropdown-item logout"
                                        onClick={logout}
                                    >
                                        🚪 Logout
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link login-btn">
                                Login
                            </Link>
                            <Link to="/register" className="nav-link register-btn">
                                Register
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
