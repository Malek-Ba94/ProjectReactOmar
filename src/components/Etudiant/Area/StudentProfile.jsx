import React,{useState,useEffect} from 'react'
import SideBar from '../Utils/SideBar'

function StudentProfile() {
   const [userconnected,setUserConnected]=useState({});
  
      useEffect(()=>{
  
          //  Mounting (en construction )
          let user_connected=JSON.parse(localStorage.getItem("user_connected"));
  
         if(user_connected!=null){
          setUserConnected(user_connected);
         }
      },[])
  return (
   <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
      <SideBar/>

      {/* Main Content (Profile) */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-gray-700 mb-6">Mon Profil</h1>

        <div className="bg-white p-8 rounded-2xl shadow-md max-w-3xl mx-auto">
          {/* Avatar */}
          <div className="flex flex-col items-center mb-6">
            <img
              src={"https://placehold.co/600x400?text="+userconnected.name}
              alt="Avatar étudiant"
              className="w-28 h-28 rounded-full shadow-lg border-4 border-blue-500"
            />
            <h2 className="mt-4 text-2xl font-semibold text-gray-800">{userconnected.name}</h2>
            <p className="text-gray-500">Étudier en {userconnected.domaine}</p>
          </div>

          {/* Informations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <p className="font-semibold">📧 Email :</p>
              <p className="text-gray-600">{userconnected.email}</p>
            </div>
            <div>
              <p className="font-semibold">📱 Téléphone :</p>
              <p className="text-gray-600">+{userconnected.mobile}</p>
            </div>
            <div>
              <p className="font-semibold">🏠 Adresse :</p>
              <p className="text-gray-600">{userconnected.adresse}</p>
            </div>
            <div>
              <p className="font-semibold">🎓 Domaine d’étude :</p>
              <p className="text-gray-600">{userconnected.domaine}</p>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-8 text-center">
            <button className="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold shadow-md hover:shadow-xl hover:from-blue-700 hover:to-blue-500 transition">
              Modifier mon profil
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default StudentProfile