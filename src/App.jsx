import React from 'react'

import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Home from './components/Landing/Home'
import LoginEtudiant from './components/Etudiant/Auth/LoginEtudiant'
import RegisterEtudiant from './components/Etudiant/Auth/RegisterEtudiant'
import NotFound from './components/Errors/NotFound'
import StudentArea from './components/Etudiant/Area/StudentArea'
import StudentOverview from './components/Etudiant/Area/StudentOverview'
import InscriptionComp from './components/Etudiant/Area/InscriptionComp'
import StudentProfile from './components/Etudiant/Area/StudentProfile'

function App() {
  return (
    <>
     <BrowserRouter>
     
       <Routes>
          {/* Routage de l'application  */}
           <Route path='/' element={<Home/>}    />

        <Route path='/etudiant'>
             <Route path='login' element={<LoginEtudiant/>}/>
             <Route path='register' element={<RegisterEtudiant/> }/>
             <Route path='etudiant-area'     >
                    <Route path='overview' element={<StudentOverview/>}/>
                    <Route path='inscription' element={<InscriptionComp/>}/>
                    <Route path='profile' element={<StudentProfile/>} />
               
             </Route>
        </Route>

        <Route path='/formateur'>

        </Route>


        <Route path='/admin'>

        </Route>


        {/* Not found Route  */}

        <Route  path='*' element={<NotFound/>} />


       </Routes>
     </BrowserRouter>
    </>
  )
}

export default App