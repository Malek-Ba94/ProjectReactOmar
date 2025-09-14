import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2';
function RegisterEtudiant() {
const [username,setUsername]=useState("");
const [email,setEmail]=useState("");
const [Tel , setTel]=useState("");
const [Adresse,setAdresse]=useState("");
const [Mdp,setMdp]=useState("");
const [domaine,setDomaine]=useState("");

function ViderInput(){
    setUsername("");
    setEmail("");
    setMdp("")
    setTel("")
    setDomaine("")
    setAdresse("");
    
}

function UserRegister(){
// 1-Récuperer le tableux qui contient tous les utilisateurs 
let usersTab=JSON.parse(localStorage.getItem("list-of-users"));
if(usersTab==null){
   Swal.fire({
  title: "Erreur Survenu, Réssayer Plus Tard",
  icon:"error",
  draggable: true,
  timer:2000,
  showConfirmButton:false
});

localStorage.setItem("list-of-users",JSON.stringify([]))

}else{

    // 2- Formuler objet de l'utilisateur 
    let obj={
        name:username,
        email:email,
        mobile:Tel,
        adresse:Adresse,
        password:Mdp,
        domaine:domaine
    }
    // 3 -Stocker objet créer sur Localstorage 
    usersTab.push(obj);
    localStorage.setItem("list-of-users",JSON.stringify(usersTab));

      Swal.fire({
  title: "Compte Crée",
  icon:"success",
  draggable: true,
  timer:2000,
  showConfirmButton:false
});


setTimeout(()=>ViderInput(),2000)


   
}



}



  return (
     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-blue-600">🎓 Orientation+</h1>
          <p className="text-gray-500 mt-2">Créer un compte étudiant</p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom d’utilisateur
            </label>
            <input
              type="text"
              value={username}
              placeholder="Votre nom d’utilisateur"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              required
              onChange={(ev)=>setUsername(ev.target.value)}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email étudiant
            </label>
            <input
              type="email"
              value={email}
              placeholder="exemple@email.com"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              required
               onChange={(ev)=>setEmail(ev.target.value)}
            />
          </div>

          {/* Téléphone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Téléphone
            </label>
            <input
              type="tel"
              value={Tel}
              placeholder="+212 600 000 000"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              required
               onChange={(ev)=>setTel(ev.target.value)}
            />
          </div>

          {/* Adresse */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Adresse
            </label>
            <input
              type="text"
              value={Adresse}
              placeholder="Votre adresse complète"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              required
               onChange={(ev)=>setAdresse(ev.target.value)}
            />
          </div>

          {/* Mot de passe */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              value={Mdp}
              placeholder="********"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              required
               onChange={(ev)=>setMdp(ev.target.value)}
            />
          </div>

          {/* Domaine d’étude */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Domaine d’étude
            </label>
            <select
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              required
              value={domaine}
               onChange={(ev)=>setDomaine(ev.target.value)}
            >
              <option value="">-- Sélectionnez un domaine --</option>
              <option value="informatique">Informatique</option>
              <option value="finance">Finance</option>
              <option value="medecine">Médecine</option>
              <option value="droit">Droit</option>
              <option value="architecture">Architecture</option>
              <option value="autre">Autre</option>
            </select>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold hover:from-blue-700 hover:to-blue-500 transition-all shadow-lg"

            onClick={UserRegister}
          >
            Créer un compte
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>
            Vous avez déjà un compte ?{" "}
            <Link to="/etudiant/login" className="text-blue-600 hover:underline">
              Connectez-vous
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterEtudiant