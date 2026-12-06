import { useEffect, useState } from "react";
import DoctorCard from "../component/DoctorCard";
import axios from "axios";

function Home() {
    let [doctorData, setDoctorData] = useState([]);
    let [searchDoctor, setSearchDoctor] = useState("")
    // useEffect(() => {
    //     fetch("https://api-bdti.onrender.com/doctors")
    //         .then((resp) => (resp.json()))
    //         .then((data) => { setDoctorData(data) })
    //         .catch((error) => (console.log(error)))
    // }, [])

      async function getDoctors(parms)
      {
        let resp = await axios.get('https://api-bdti.onrender.com/doctors')
        console.log(resp)
        setDoctorData(resp.data)
      }
      useEffect(() =>
    {
        getDoctors()
    },[])


    let filterDoctor = doctorData.filter((d) => {
        return d.name.toLowerCase().includes(searchDoctor.toLowerCase())
    })

    let container = {
        display: "flex",
        justifyContent: "flex-start",
        flexWrap: "wrap",
        gap: "20px",
        margin: "22px",
    }

    return (
        <div>
            <center>
                <label style={{ fontSize: "25px" }}>Search for Doctor </label>
                <input type="text" name="search" id="search" onChange={(e) => {
                    setSearchDoctor(e.target.value)
                }} style={{
                    padding: "10px", width:
                        "30%", borderRadius: "8px", border: "2px solid black"
                }} />
            </center>
            <div style={container}>
                {filterDoctor.length > 0 ? (filterDoctor.map((d) => (
                    <DoctorCard  key={d.id} id={d.id} name={d.name} age={d.age} salary={d.salary}
                        gender={d.gender} specialization={d.specialization} />
                ))) : <h1>No Doctor Found ...</h1>}
            </div>
        </div>

    )
}

export default Home;



// import { useState } from "react";
// import { useEffect } from "react";
// import DoctorCard from "./component/DoctorCard";

// function App()
// {
//   let [doctorData,setDoctorData]=useState({});
  
//     useEffect(() => 
//       {
//         fetch("https://api-bdti.onrender.com/doctors")
//         .then((resp) => (resp.json()))
//         .then((data) => { setDoctorData(data) })
//         .catch((error) => (console.log(error)))
     
//       },[])
//       console.log(doctorData)
//       return(
    
//             <div>
//                {doctorData.length > 0 ?(doctorData.map((d) => (
               
//                  <DoctorCard key={d.id} name={d.name} age={d.age} salary={d.salary} gender={d.gender} specialization={d.specialization}/>
//                   ))):<h1 align ='center'>Doctor Details Loading....</h1>
//               }

// </div>)
// }

              