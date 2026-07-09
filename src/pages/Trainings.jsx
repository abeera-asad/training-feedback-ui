import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function Trainings() {

    const [trainings, setTrainings] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        axios.get("http://localhost:8080/training/all")
            .then((response) => {
                setTrainings(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    const filteredTrainings = trainings.filter((training) =>
        training.trainingName.toLowerCase().includes(search.toLowerCase()) ||
        training.completionDate.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container">

            <h1>Trainings</h1>

            <p>Total Trainings: {filteredTrainings.length}</p>

            <input
                type="text"
                placeholder="🔍 Search by Training Name or Completion Date..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />

            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Training Name</th>
                        <th>Completion Date</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredTrainings.map((training) => (

                        <tr key={training.id}>

                            <td>{training.id}</td>
                            <td>{training.trainingName}</td>
                            <td>{training.completionDate}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default Trainings;