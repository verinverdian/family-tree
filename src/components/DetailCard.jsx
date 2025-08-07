// src/components/DetailCard.jsx
import React from "react";

const DetailCard = ({ person }) => {
  if (!person) return null;

  return (
    <div className="detail-card">
      <h3>{person.name}</h3>
      <p>
        <strong>Alamat:</strong> {person.address}
      </p>
      <p>
        <strong>Pekerjaan:</strong> {person.job}
      </p>
    </div>
  );
};

export default DetailCard;
