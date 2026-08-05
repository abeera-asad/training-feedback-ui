import { NavLink } from "react-router-dom";
import { useState } from "react";

import {
    FaLightbulb,
    FaHome,
    FaUsers,
    FaBook,
    FaClipboardList,
    FaCommentDots,
    FaChevronDown,
    FaChevronRight,
    FaCog,
    FaSignOutAlt
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar() {

    const [employeeOpen, setEmployeeOpen] = useState(true);
    const [trainingOpen, setTrainingOpen] = useState(false);
    const [feedbackOpen, setFeedbackOpen] = useState(false);
    const [assignmentOpen, setAssignmentOpen] = useState(false);

    return (

        <aside className="sidebar">

            <div>

                <div className="logo-area">

                    <div className="logo-icon">
                        <FaLightbulb />
                    </div>

                    <div>

                        <h2>LUMINA</h2>

                        <span>Training Management</span>

                    </div>

                </div>

                <nav className="menu">

                    <NavLink to="/">
                        <FaHome />
                        Dashboard
                    </NavLink>

                    <div
                        className="menu-section"
                        onClick={() => setEmployeeOpen(!employeeOpen)}
                    >

                        <span>
                            <FaUsers />
                            Employees
                        </span>

                        {employeeOpen ? <FaChevronDown /> : <FaChevronRight />}

                    </div>

                    {employeeOpen && (

                        <div className="submenu">

                            <NavLink to="/employees">
                                Employee List
                            </NavLink>

                            <NavLink to="/add-employee">
                                Add Employee
                            </NavLink>

                        </div>

                    )}

                    <div
                        className="menu-section"
                        onClick={() => setTrainingOpen(!trainingOpen)}
                    >

                        <span>
                            <FaBook />
                            Trainings
                        </span>

                        {trainingOpen ? <FaChevronDown /> : <FaChevronRight />}

                    </div>

                    {trainingOpen && (

                        <div className="submenu">

                            <NavLink to="/trainings">
                                Training List
                            </NavLink>

                            <NavLink to="/add-training">
                                Add Training
                            </NavLink>

                        </div>

                    )}

                    <div
                        className="menu-section"
                        onClick={() => setFeedbackOpen(!feedbackOpen)}
                    >

                        <span>
                            <FaCommentDots />
                            Feedback
                        </span>

                        {feedbackOpen ? <FaChevronDown /> : <FaChevronRight />}

                    </div>

                    {feedbackOpen && (

                        <div className="submenu">

                            <NavLink to="/feedback">
                                Feedback
                            </NavLink>

                            <NavLink to="/feedback-history">
                                History
                            </NavLink>

                        </div>

                    )}

                    <div
                        className="menu-section"
                        onClick={() => setAssignmentOpen(!assignmentOpen)}
                    >

                        <span>
                            <FaClipboardList />
                            Assignment
                        </span>

                        {assignmentOpen ? <FaChevronDown /> : <FaChevronRight />}

                    </div>

                    {assignmentOpen && (

                        <div className="submenu">

                            <NavLink to="/assign-training">
                                Assign Training
                            </NavLink>

                            <NavLink to="/employee-training">
                                Assignment List
                            </NavLink>

                        </div>

                    )}

                </nav>

            </div>

            <div className="bottom-menu">

                <a href="#">
                    <FaCog />
                    Settings
                </a>

                <a href="#">
                    <FaSignOutAlt />
                    Logout
                </a>

            </div>

        </aside>

    );

}

export default Sidebar;