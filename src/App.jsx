import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddTraining from "./pages/AddTraining";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Trainings from "./pages/Trainings";
import EmployeeTraining from "./pages/EmployeeTraining";
import Feedback from "./pages/Feedback";
import AddEmployee from "./pages/AddEmployee";
import AssignTraining from "./pages/AssignTraining";
import FeedbackHistory from "./pages/FeedbackHistory";

import "./App.css";

function App() {

    return (

        <BrowserRouter>

            <nav className="navbar">

                <h2>Training Feedback System</h2>

                <div>

                    <Link to="/">🏠 Dashboard</Link>

                    <Link to="/employees">👥 Employees</Link>

                    <Link to="/add-employee">➕ Add Employee</Link>

                    <Link to="/trainings">📚 Trainings</Link><Link to="/add-training">➕ Add Training</Link>

                    <Link to="/assign-training">🎓 Assign Training</Link>

                    <Link to="/employee-training">📋 Employee Training</Link>

                    <Link to="/feedback">📝 Feedback</Link>

                    <Link to="/feedback-history">📊 Feedback History</Link>

                </div>

            </nav>

            <Routes>

                <Route path="/" element={<Dashboard />} />

                <Route path="/employees" element={<Employees />} />

                <Route path="/add-employee" element={<AddEmployee />} />

                <Route path="/trainings" element={<Trainings />} />

                <Route path="/assign-training" element={<AssignTraining />} />

                <Route path="/employee-training" element={<EmployeeTraining />} />

                <Route path="/feedback" element={<Feedback />} />

                <Route path="/feedback-history" element={<FeedbackHistory />} />
                <Route path="/add-training" element={<AddTraining />} />

            </Routes>

        </BrowserRouter>

    );

}

export default App;