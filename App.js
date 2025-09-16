import React, { useState } from "react";
function App(){
     const [count,setCount] = useState(0);

       return(
           <div>
            <button className="btn" onClick = {()=>setCount(count+1)}>Increment</button>
           <button className="btn" onClick = {()=>setCount(count-1)}>Decrement</button>
           <p>Count is {count} </p>
           </div>
       );
  };
export default App;