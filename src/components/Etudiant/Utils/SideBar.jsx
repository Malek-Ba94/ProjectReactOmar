import React from 'react'
import { Link ,useNavigate} from 'react-router-dom'

function SideBar() {

const navigate=useNavigate();

  function LogOut(){
    localStorage.removeItem("user_connected");
    // Redirection 
   navigate("/etudiant/login")
  }
  return (
     <aside className="w-full md:w-64 bg-gradient-to-b from-blue-600 to-blue-500 text-white shadow-xl">
        <div className="p-6 text-center font-bold text-2xl border-b border-blue-400">
          🎓 Orientation+
        </div>
        <nav className="flex md:flex-col flex-row justify-around md:justify-start p-4 space-y-0 md:space-y-4">
          <Link to="/etudiant/etudiant-area/overview" className="px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Overview
          </Link>
          <Link to="/etudiant/etudiant-area/profile" className="px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Profil
          </Link>
          <Link to="/etudiant/etudiant-area/inscription" className="px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Inscription
          </Link>
       
          <button
            href="#"
            className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 transition md:mt-auto"
            onClick={LogOut}
          >
            Déconnexion
          </button>
        </nav>
      </aside>
  )
}

export default SideBar