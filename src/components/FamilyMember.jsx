// src/components/FamilyMember.jsx
import React from 'react';

const FamilyMember = ({ member }) => {
  return (
    <div className="member">
      <img src={member.photo} alt={member.name} />
      <h3>{member.name}</h3>
      <p>{member.job}</p>
      <p>{member.address}</p>
    </div>
  );
};

export default FamilyMember;
