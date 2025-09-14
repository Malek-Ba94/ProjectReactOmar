import React, { useEffect, useState } from 'react'
import SideBar from '../Utils/SideBar'

function StudentOverview() {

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

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-gray-700 mb-6">
          Bonjour <span style={{textTransform:"uppercase"}}>{userconnected.name}</span>
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-lg font-semibold text-gray-700">Inscription</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">0</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-lg font-semibold text-gray-700">Université</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">0</p>
          </div>
         
        </div>

        {/* Recent activities */}
        
      </main>
    </div>
  )
}

export default StudentOverview