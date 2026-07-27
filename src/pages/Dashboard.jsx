import { useNavigate } from "react-router-dom";

import {
    FaUsers,
    FaBook,
    FaClipboardCheck,
    FaStar
} from "react-icons/fa";

import "./Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    return (

        <div className="stats-grid">

            <div
                className="stat-card"
                onClick={() => navigate("/employees")}
            >

                <div className="stat-icon blue">
                    <FaUsers />
                </div>

                <div>

                    <h2>Employees</h2>

                    <h1>124</h1>

                    <p>Registered Employees</p>

                </div>

            </div>

            <div
                className="stat-card"
                onClick={() => navigate("/trainings")}
            >

                <div className="stat-icon green">
                    <FaBook />
                </div>

                <div>

                    <h2>Trainings</h2>

                    <h1>18</h1>

                    <p>Available Trainings</p>

                </div>

            </div>

            <div
                className="stat-card"
                onClick={() => navigate("/employee-training")}
            >

                <div className="stat-icon orange">
                    <FaClipboardCheck />
                </div>

                <div>

                    <h2>Assignments</h2>

                    <h1>72</h1>

                    <p>Training Assigned</p>

                </div>

            </div>

            <div
                className="stat-card"
                onClick={() => navigate("/feedback-history")}
            >

                <div className="stat-icon purple">
                    <FaStar />
                </div>

                <div>

                    <h2>Feedback</h2>

                    <h1>95%</h1>

                    <p>Completion Rate</p>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;