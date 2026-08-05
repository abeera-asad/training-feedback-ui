import {
    FaBell,
    FaCog,
    FaSearch,
    FaUserCircle
} from "react-icons/fa";

import "./Header.css";

function Header() {

    return (

        <header className="header">

            <h2>Dashboard</h2>

            <div className="header-right">

                <div className="search-container">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search..."
                    />

                </div>

                <button className="header-icon">
                    <FaBell />
                </button>

                <button className="header-icon">
                    <FaCog />
                </button>

                <div className="profile">

                    <FaUserCircle />

                    <span>Admin</span>

                </div>

            </div>

        </header>

    );

}

export default Header;