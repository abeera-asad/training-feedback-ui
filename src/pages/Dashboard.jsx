import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Dashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({
        totalEmployees: 0,
        totalTrainings: 0,
        pendingFeedback: 0,
        completedFeedback: 0,
        overdueFeedback: 0
    });

    useEffect(() => {

        axios.get("http://localhost:8080/dashboard")
            .then(response => {
                setDashboard(response.data);
            })
            .catch(error => {
                console.log(error);
            });

    }, []);

    return (

        <div className="container">

            <h1>Training Feedback Management System</h1>

            <div className="dashboard">

                <div
                    className="card"
                    onClick={() => navigate("/employees")}
                >
                    <h2>👥 Employees</h2>
                    <p>{dashboard.totalEmployees}</p>
                    <small>View Employees →</small>
                </div>

                <div
                    className="card"
                    onClick={() => navigate("/trainings")}
                >
                    <h2>📚 Trainings</h2>
                    <p>{dashboard.totalTrainings}</p>
                    <small>View Trainings →</small>
                </div>

                <div
                    className="card"
                    onClick={() => navigate("/employee-training")}
                >
                    <h2>⏳ Pending Feedback</h2>
                    <p>{dashboard.pendingFeedback}</p>
                    <small>View Pending →</small>
                </div>

                <div
                    className="card"
                    onClick={() => navigate("/feedback-history")}
                >
                    <h2>✅ Completed Feedback</h2>
                    <p>{dashboard.completedFeedback}</p>
                    <small>View History →</small>
                </div>

                <div
                    className="card"
                    onClick={() => navigate("/employee-training")}
                >
                    <h2>⚠️ Overdue Feedback</h2>
                    <p>{dashboard.overdueFeedback}</p>
                    <small>View Overdue →</small>
                </div>

            </div>

        </div>

    );

}

export default Dashboard;