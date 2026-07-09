import { useState } from "react";
import axios from "axios";
import "../App.css";

function AddTraining() {

    const [training, setTraining] = useState({
        trainingName: "",
        completionDate: ""
    });

    const handleChange = (e) => {

        setTraining({
            ...training,
            [e.target.name]: e.target.value
        });

    };

    const saveTraining = () => {

        axios.post("http://localhost:8080/training", training)
            .then(() => {

                alert("Training Added Successfully!");

                setTraining({
                    trainingName: "",
                    completionDate: ""
                });

            })
            .catch(error => {

                console.log(error);
                alert("Error Saving Training");

            });

    };

    return (

        <div className="container">

            <h1>Add Training</h1>

            <label>Training Name</label>

            <br />

            <input
                type="text"
                name="trainingName"
                value={training.trainingName}
                onChange={handleChange}
            />

            <br /><br />

            <label>Completion Date</label>

            <br />

            <input
                type="date"
                name="completionDate"
                value={training.completionDate}
                onChange={handleChange}
            />

            <br /><br />

            <button onClick={saveTraining}>
                Save Training
            </button>

        </div>

    );

}

export default AddTraining;