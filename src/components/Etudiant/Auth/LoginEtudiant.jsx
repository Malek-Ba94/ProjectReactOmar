import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
function LoginEtudiant() {

    const navigate=useNavigate();

    const [email,setEmail]=useState("");
    const [Mdp,setMdp]=useState("");



    function LoginUser(){
        let usersTab=JSON.parse(localStorage.getItem("list-of-users"));

        if(usersTab==null){
             Swal.fire({
              title: "Erreur Survenu, Réssayer Plus Tard",
              icon:"error",
              draggable: true,
              timer:2000,
              showConfirmButton:false
            });
            
        }else{
            //  Check Login with email and password (Recherche)

            // find

            let user=usersTab.find((el,idx)=>el.email==email && el.password==Mdp);

            if(user==undefined){
                    Swal.fire({
              title: "User Unfound",
              icon:"error",
              draggable: true,
              timer:2000,
              showConfirmButton:false
            });
            }else{

                localStorage.setItem("user_connected",JSON.stringify(user));
                      Swal.fire({
                  title: "Bienvenue "+user.name,
                  icon:"success",
                  draggable: true,
                  timer:2000,
                  showConfirmButton:false
                });

                // Redirection vers Overview
                    setTimeout(()=>{
                           // Traitement 

                           navigate("/etudiant/etudiant-area/overview")

                    },3000)
            }
        }
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-blue-600">🎓 Orientation+</h1>
          <p className="text-gray-500 mt-2">Connexion Étudiant</p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email étudiant
            </label>
            <input
              type="email"
              placeholder="exemple@email.com"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              required
              onChange={(ev)=>setEmail(ev.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="********"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              required
              onChange={(ev)=>setMdp(ev.target.value)}

            />
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold hover:from-blue-700 hover:to-blue-500 transition-all shadow-lg"
            onClick={LoginUser}
          >
            Se connecter
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>
            Pas encore de compte ?{" "}
            <Link to="/etudiant/register" className="text-blue-600 hover:underline">
              Créez un compte
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginEtudiant