// src/components/FamilyCard.jsx
import React from "react";
import "./FamilyCard.css";

const FamilyCard = ({ person, onClick }) => (
  <div className="family-card" onClick={() => onClick(person)}>
    <img src={person.photo} alt={person.name} />
    <div>{person.name}</div>
  </div>
);

export default FamilyCard;
