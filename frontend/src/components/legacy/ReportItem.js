import React, { useState } from "react";

function ReportItem(){

  const [item,setItem] = useState("");
  const [items,setItems] = useState([]);

  const addItem = () => {

    if(item !== ""){
      setItems([...items,item]);
      setItem("");
    }

  };

  return(

    <div>

      <h2>Report Lost Item</h2>

      <input
        type="text"
        placeholder="Enter Lost Item"
        value={item}
        onChange={(e)=>setItem(e.target.value)}
      />

      <br/>

      <button onClick={addItem}>
        Add Item
      </button>

      <h3>Reported Items</h3>

      <ul>

        {items.map((i,index)=>(
          <li key={index}>{i}</li>
        ))}

      </ul>

    </div>

  );

}

export default ReportItem;