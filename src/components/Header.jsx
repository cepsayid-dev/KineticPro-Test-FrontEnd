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


                    <>
                        <Link to="/login" className="nav-link login-btn">
                            Login
                        </Link>
                        <Link to="/register" className="nav-link register-btn">
                            Register
                        </Link>
                    </>

                </nav>
            </div>
        </header>
    );
}
