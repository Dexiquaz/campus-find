import React from "react";

function FoundItem(){

  const item = "Mobile Phone";
  const location = "Cafeteria";
  const date = "9 March 2026";

  return(
    <div>
      <h2>Found Item Details</h2>

      <p>Item: {item}</p>
      <p>Location Found: {location}</p>
      <p>Date: {date}</p>

    </div>
  );
}

export default FoundItem;