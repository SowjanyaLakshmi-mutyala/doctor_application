// import DoctorCard from "./component/DoctorCard";
// import Navbar from "./component/Navbar";
//import DoctorCard from "./component/DoctorCard";
//import AddDoctor from "./Pages/AddDoctor";
// import Home from "./Pages/Home";
//import Products from "./Pages/Products";
// import {BrowserRouter, Route, Routes} from "react-router-dom"
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import AddDoctor from "./Pages/AddDoctor";
// //import AddStudent from "./Pages/AddStudent";
// import Home from "./Pages/Home";
// import UpdateDoctor from "./Pages/updateDoctor";
// import Navbar from "./component/Navbar";
// import PageNotFound from "./Pages/PageNotFound";
// import AddStudent from "./Pages/AddStudent";
// import StateEx from "./Pages/BasicExampleUseState";
//import StateEx from "./Pages/State";
//import Student from "./Pages/Student";

import Home from "./Pages/Home";

function App() {
  return (
    <div>
      <Home />
    </div>
  )
}

export default App;






























//-------------------------------use Effect--------------------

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
// export default App;
//--------------------------------------------------------------
              
              
            //     {/* {doctorData.length > 0 ?(doctorData.map((d) => (
            //       <div key :{d.id}>
            //       <h3>Name:{d.name}</h3>
            //       <h3>Salary :{d.salary}</h3>
            //       <h3>Gender:{d.gender}</h3
            //       <h3>Age :{d.age}</h3>
            //       <h3>Specialization:{d.specialization}</h3>
            //  </div>
            //     ))) :<h1 align='center'>Doctor Details Loading.......</h1>}
            //     </div>
            //   )
            //   }
            //     // {/* <DoctorCard name={doctorData.name}  */}
                //             age = {doctorData.age} 
                //             salary= {doctorData.salary}
                //             gender={doctorData.age}
                //             specialization={doctorData.specialization}
                // /> */}
           

    
    
//-----------------------------------------------

  //   <div>
  //     <BrowserRouter>
  //     <Navbar />
  //       <Routes>
  //         <Route path="/" element ={<Home/>} />
  //         <Route path="/addDoctor" element ={<AddDoctor/>} />
  //         <Route path="/updateDoctor/:id"element={<UpdateDoctor/>}/>
  //         <Route path="*" element={<PageNotFound/>}/>
  //          </Routes>
  //     </BrowserRouter>
  //   </div>

            // ) 
  
 
//-----------------------------------------------------
