// src/components/SpouseColumn.jsx
import React, { useState } from "react";
import FamilyCard from "./FamilyCard";

const SpouseColumn = ({ spouse, onSelect }) => {
  const [openSpouse, setOpenSpouse] = useState(false);
  const [openChildren, setOpenChildren] = useState({}); // track open per anak

  const toggleChild = (index) => {
    setOpenChildren((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="spouse-column">
      <div className="spouse-label">{spouse.label}</div>
      <FamilyCard person={spouse} onClick={onSelect} />
      <button onClick={() => setOpenSpouse(!openSpouse)} style={{ marginTop: "5px" }}>
        {openSpouse ? "Sembunyikan Anak" : "Lihat Anak"}
      </button>

      {openSpouse &&
        (spouse.children.length > 0 ? (
          <div className="children-row">
            {spouse.children.map((child, index) => (
              <div key={index}>
                <FamilyCard person={child} onClick={onSelect} />
                {child.children && child.children.length > 0 && (
                  <button onClick={() => toggleChild(index)}>
                    {openChildren[index] ? "Sembunyikan Cucu" : "Lihat Cucu"}
                  </button>
                )}
                {openChildren[index] &&
                  child.children.map((grandchild, i) => (
                    <div className="grandchild" key={i}>
                      <FamilyCard person={grandchild} onClick={onSelect} />
                    </div>
                  ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="no-child">(Tidak punya anak)</div>
        ))}
    </div>
  );
};

export default SpouseColumn;
