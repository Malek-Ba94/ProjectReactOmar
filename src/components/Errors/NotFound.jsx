import React from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 text-white px-4">
      {/* Texte principal */}
      <h1 className="text-9xl font-extrabold drop-shadow-lg animate-bounce">404</h1>
      <h2 className="text-3xl md:text-4xl font-bold mt-4">Page non trouvée</h2>
      <p className="mt-3 text-lg text-gray-200 text-center max-w-lg">
        Oups 😅 La page que vous cherchez n’existe pas ou a été déplacée.
      </p>

      {/* Bouton */}
      <Link  to="/">
      <button
 
        className="mt-6 px-6 py-3 rounded-xl bg-white text-blue-600 font-semibold shadow-xl hover:shadow-2xl hover:bg-gray-100 transition-all"
      >
        ⬅ Retour à l’accueil
      </button>
      </Link>
    </div>
  )
}

export default NotFound