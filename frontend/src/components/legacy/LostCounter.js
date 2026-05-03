import React, { useState, useEffect } from "react";

function LostCounter(){

  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = "Lost Items: " + count;
  });

  return(
    <div>

      <h2>Lost Items Report Counter</h2>

      <p>Total Lost Items: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Report Lost Item
      </button>

    </div>
  );
}

export default LostCounter;