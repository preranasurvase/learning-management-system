

import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
            <div className="container">

                <Link className="navbar-brand fw-bold fs-3" to="/">
                    <span className="text-warning">Learn</span>Hub
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">
                    <div className="navbar-nav ms-auto gap-lg-3">

                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                `nav-link fw-semibold ${isActive ? "active text-warning" : "text-white"}`
                            }
                        >
                            Courses
                        </NavLink>

                        <NavLink
                            to="/my-enrollments"
                            className={({ isActive }) =>
                                `nav-link fw-semibold ${isActive ? "active text-warning" : "text-white"}`
                            }
                        >
                            My Enrollments
                        </NavLink>

                    </div>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
