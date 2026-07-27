import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import Trainings from "./pages/Trainings";
import AddTraining from "./pages/AddTraining";
import AssignTraining from "./pages/AssignTraining";
import EmployeeTraining from "./pages/EmployeeTraining";
import Feedback from "./pages/Feedback";
import FeedbackHistory from "./pages/FeedbackHistory";

import "./App.css";

function App() {

    return (

        <BrowserRouter>

            <Layout>

                <Routes>

                    <Route path="/" element={<Dashboard />} />

                    <Route path="/employees" element={<Employees />} />

                    <Route path="/add-employee" element={<AddEmployee />} />

                    <Route path="/trainings" element={<Trainings />} />

                    <Route path="/add-training" element={<AddTraining />} />

                    <Route path="/assign-training" element={<AssignTraining />} />

                    <Route path="/employee-training" element={<EmployeeTraining />} />

                    <Route path="/feedback" element={<Feedback />} />

                    <Route path="/feedback-history" element={<FeedbackHistory />} />

                </Routes>

            </Layout>

        </BrowserRouter>

    );

}

export default App;