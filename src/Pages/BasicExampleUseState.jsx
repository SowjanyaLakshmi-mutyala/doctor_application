import { useState } from "react";

function StateEx()
{
    let[counter,setcounter]=useState(0);
    return(
        <>
        <h1>Counter:{counter}</h1>
        <button onClick={() => {setcounter(counter++);console.log(counter)}}>Plus</button>
        <button onClick={() => {setcounter(counter--);console.log(counter)}}>Minus</button>



        </>
    )
}
export default StateEx;