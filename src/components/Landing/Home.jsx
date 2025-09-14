import React from 'react'
import "./css/landing.css"
import { Link } from 'react-router-dom'
function Home() {
  return (
    <>
  <header className="bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 text-white text-center py-6 shadow-xl sticky top-0 z-50">
    <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide drop-shadow-lg">
      🎓 Orientation+
    </h1>
  </header>
  {/* Hero Section */}
  <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vlRRLN2yBwytWJ_PsqN_bZ7Oba9r0dthFg&s"
      className="absolute inset-0 w-full h-full object-cover scale-105 transform transition duration-1000 hover:scale-110"
      alt="Hero Background"
    />
    <div className="absolute inset-0 bg-black/50" />
    <div className="relative z-10 max-w-3xl px-6 fade-up">
      <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
        Construis ton avenir avec{" "}
        <span className="text-blue-400">Orientation+</span>
      </h2>
      <p className="mb-6 text-lg md:text-xl">
        Découvrez les meilleures opportunités académiques et professionnelles
        adaptées à votre profil.
      </p>
      <Link to="/etudiant/login">
      <button className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-800 hover:to-blue-600 transition-all px-8 py-3 rounded-full text-lg font-semibold shadow-2xl hover:shadow-blue-400/50 cta">
        Commencer Maintenant
      </button>
      </Link>
      
    </div>
  </section>
  {/* À propos */}
  <section className="py-16 bg-white">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
      <div className="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
          À propos de nous
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Orientation+ est une application innovante qui aide les étudiants à
          trouver leur chemin académique et professionnel. Grâce à notre
          plateforme, vous pouvez accéder à des conseils personnalisés,
          découvrir des filières adaptées et bénéficier d’outils modernes pour
          planifier votre avenir.
        </p>
      </div>
      <div className="fade-up delay-200">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF--4_cJJxkZpXRk2chy4f7GKgTc5vmIXwjg&s"
          className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
          alt="Orientation Étudiants"
        />
      </div>
    </div>
  </section>
  {/* Services */}
  <section className="py-16 bg-gradient-to-r from-gray-50 to-blue-50">
    <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-600 mb-10 fade-up">
      Nos Services
    </h2>
    <div className="container mx-auto px-6 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      <div className="bg-white rounded-xl shadow-xl p-6 text-center hover:-translate-y-3 hover:shadow-2xl transition transform fade-up">
        <div className="text-5xl mb-3">📚</div>
        <h3 className="font-semibold text-lg mb-2">Guidance académique</h3>
        <p className="text-gray-500 text-sm">
          Choisissez les bonnes filières en fonction de vos compétences.
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-xl p-6 text-center hover:-translate-y-3 hover:shadow-2xl transition transform fade-up">
        <div className="text-5xl mb-3">💼</div>
        <h3 className="font-semibold text-lg mb-2">Orientation carrière</h3>
        <p className="text-gray-500 text-sm">
          Trouvez la voie professionnelle adaptée à votre profil.
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-xl p-6 text-center hover:-translate-y-3 hover:shadow-2xl transition transform fade-up">
        <div className="text-5xl mb-3">🌍</div>
        <h3 className="font-semibold text-lg mb-2">Études à l’étranger</h3>
        <p className="text-gray-500 text-sm">
          Découvrez les meilleures opportunités internationales.
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-xl p-6 text-center hover:-translate-y-3 hover:shadow-2xl transition transform fade-up">
        <div className="text-5xl mb-3">🤝</div>
        <h3 className="font-semibold text-lg mb-2">Coaching personnalisé</h3>
        <p className="text-gray-500 text-sm">
          Bénéficiez d’un accompagnement par des experts.
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-xl p-6 text-center hover:-translate-y-3 hover:shadow-2xl transition transform fade-up">
        <div className="text-5xl mb-3">🧭</div>
        <h3 className="font-semibold text-lg mb-2">Tests d’orientation</h3>
        <p className="text-gray-500 text-sm">
          Évaluez vos aptitudes et trouvez votre passion.
        </p>
      </div>
    </div>
  </section>
  {/* Témoignages */}
  <section className="py-16 bg-white">
    <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-600 mb-10 fade-up">
      Témoignages
    </h2>
    <div className="container mx-auto px-6 flex flex-wrap justify-center gap-8">
      <div className="bg-gray-100 rounded-xl shadow-xl p-6 max-w-xs text-center italic fade-up hover:shadow-2xl">
        <p>"Grâce à Orientation+, j’ai trouvé ma filière idéale !"</p>
        <h4 className="mt-4 font-semibold">- Sarah, Étudiante</h4>
      </div>
      <div className="bg-gray-100 rounded-xl shadow-xl p-6 max-w-xs text-center italic fade-up hover:shadow-2xl">
        <p>
          "Un accompagnement incroyable qui m’a permis de réussir mes choix."
        </p>
        <h4 className="mt-4 font-semibold">- Yassine, Étudiant</h4>
      </div>
      <div className="bg-gray-100 rounded-xl shadow-xl p-6 max-w-xs text-center italic fade-up hover:shadow-2xl">
        <p>"Je recommande à tous les étudiants en quête d’avenir."</p>
        <h4 className="mt-4 font-semibold">- Amira, Lycéenne</h4>
      </div>
    </div>
  </section>
  {/* Contact */}
  <section className="py-16 bg-gradient-to-r from-blue-500 to-blue-700 text-white text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-6 fade-up">
      Contactez-nous
    </h2>
    <ul className="space-y-3 text-lg fade-up">
      <li>
        <strong>Tél :</strong> +212 600 123 456
      </li>
      <li>
        <strong>Email :</strong> contact@orientationplus.com
      </li>
      <li>
        <strong>Adresse :</strong> Avenue des Étudiants, Rabat, Maroc
      </li>
    </ul>
  </section>
  {/* Footer */}
  <footer className="bg-gray-900 text-white text-center py-4 shadow-inner">
    <p>© 2025 Orientation+. Tous droits réservés.</p>
  </footer>
</>

  )
}

export default Home