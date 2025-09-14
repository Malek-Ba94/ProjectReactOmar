import React from 'react'
import SideBar from '../Utils/SideBar'
function StudentArea() {
  return (
     <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
<SideBar/>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-gray-700 mb-6">
          Bonjour Nom DE L'Etudiant
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-lg font-semibold text-gray-700">Inscription</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">15</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-lg font-semibold text-gray-700">Université</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">3</p>
          </div>
         
        </div>

        {/* Recent activities */}
        
      </main>
    </div>
  )
}

export default StudentArea