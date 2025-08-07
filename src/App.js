// import logo from './logo.svg';
// import './App.css';

// src/App.js
import React, { useState } from "react";
import familyData from "./data/familyData";
import SpouseColumn from "./components/SpouseColumn";
import DetailCard from "./components/DetailCard";
import "./App.css";

function App() {
  const [selectedPerson, setSelectedPerson] = useState(null);

  return (
    <div className="App">
      <h1>Silsilah Keluarga</h1>
      <div className="tree-container">
        {familyData.spouses.map((spouse, index) => (
          <SpouseColumn
            key={index}
            spouse={spouse}
            onSelect={(person) => setSelectedPerson(person)}
          />
        ))}
      </div>
      <DetailCard person={selectedPerson} />
    </div>
  );
}

export default App;
