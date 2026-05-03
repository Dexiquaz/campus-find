import React, { useContext, useReducer, useRef, createContext } from "react";

const UserContext = createContext();

function reducer(state, action) {

  switch(action.type) {
    case "report":
      return { count: state.count + 1 };

    default:
      return state;
  }

}

function PortalComponent(){

  const user = useContext(UserContext);

  const [state, dispatch] = useReducer(reducer, {count: 0});

  const inputRef = useRef();

  const focusInput = () => {
    inputRef.current.focus();
  };

  return(

    <div>

      <h2>Lost & Found Portal Panel</h2>

      <p>User: {user}</p>

      <p>Total Reports: {state.count}</p>

      <button onClick={() => dispatch({type: "report"})}>
        Add Report
      </button>

      <br/><br/>

      <input ref={inputRef} placeholder="Enter Item Name"/>

      <button onClick={focusInput}>
        Focus Input
      </button>

    </div>

  );

}

function LostPortal(){

  return(

    <UserContext.Provider value="Student">

      <PortalComponent/>

    </UserContext.Provider>

  );

}

export default LostPortal;