import React, { useState } from 'react'
import SideBar from '../Utils/SideBar'
import axios from 'axios';
import Swal from 'sweetalert2';
function InscriptionComp() {

  const [pays,setPays]=useState("");
  const [staticUniversities,setStaticUniversities]=useState([])
  const [universities,setUniversities]=useState([]);
    
  function FetchUniversities(){
    // consomer l'api d'université 
       
    axios.get("http://universities.hipolabs.com/search?country="+pays)
    .then((res)=>{
      setUniversities(res.data)
      setStaticUniversities(res.data)
    })
       
  }



  function filterOne(){
     let filtereddata=staticUniversities.slice(0,5);
     setUniversities(filtereddata)
     
  }
  function filterTwo(){
     let filtereddata=staticUniversities.slice(0,15);
     setUniversities(filtereddata)
     
  }
  function filterThree(){
     let filtereddata=staticUniversities.slice(0,20);
     setUniversities(filtereddata)
     
  }

  function Inscription(element){
    Swal.fire({
  title: "Demande D'inscription a "+element.name+" a éte envoyé avec Succés",
  width: 600,
  padding: "3em",
  color: "#1a5ecbff",
  background: "#fff url(/images/trees.png)",
  timer:3000,
  backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `
});
  }


  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
     <SideBar/>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-gray-700 mb-6">
          Inscription Étudiant
        </h1>

        {/* Select pays */}
        <div className="mb-8">
          <label className="block text-gray-700 font-medium mb-2">
            Choisissez un pays :
          </label>
          <select className="px-6 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          onChange={(ev)=>setPays(ev.target.value)}
          >
            <option value={"morocco"}>🇲🇦 Maroc</option>
            <option value={"algeria"}>🇩🇿 Algérie</option>
            <option value={"tunisia"}>🇹🇳 Tunisie</option>
          </select>
          &nbsp;
          <button className='mt-4 w-25 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold shadow-md hover:shadow-lg transition'
          onClick={FetchUniversities}
          >
            Select Pays
          </button>
         <div className="p" style={{display:"flex",justifyContent:"center",gap:"10px"}}>
           <div style={{backgroundColor:"#1a5ecbff",padding:"5px",color:"white",cursor:"pointer"}}
           onClick={filterOne}
           >
            5
          </div>
          <div style={{backgroundColor:"#1a5ecbff",padding:"5px",color:"white",cursor:"pointer"}}
          onClick={filterTwo}
          >15</div>
          <div style={{backgroundColor:"#1a5ecbff",padding:"5px",color:"white",cursor:"pointer"}}
          onClick={filterThree}
          >20</div>
         </div>
        </div>

        {/* Universités (cartes statiques) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">



          {/* <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-bold text-blue-600">Université Mohammed V</h2>
            <p className="text-gray-600 mt-2">📍 Rabat</p>
            <p className="text-gray-500">🎓 Domaine : Informatique</p>
            <button className="mt-4 w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold shadow-md hover:shadow-lg transition">
              S'inscrire
            </button>
          </div> */}
              {universities.length>0?universities.map((el,idx)=>{
                return (
                <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition" key={idx}>
            <h2 className="text-xl font-bold text-blue-600">{el.name}</h2>
            <p className="text-gray-600 mt-2">📍 {el.country}</p>
            <p className="text-gray-500">🎓 Site web  : <a href={el.web_pages[0]}>Visit website</a></p>
            <button className="mt-4 w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold shadow-md hover:shadow-lg transition"
            onClick={()=>Inscription(el)}
            >

            
              S'inscrire
            </button>
          </div>)
              }):<h1 className='text-center text-red-500'>No data </h1>}

        

        
        </div>
      </main>
    </div>
  )
}

export default InscriptionComp