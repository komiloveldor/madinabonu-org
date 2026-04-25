import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Eror from './pages/Eror'
import '../src/style/Eror.css'
import Services from './pages/Services'
import AboutStudents from './pages/AboutStudents'
import '../src/style/AboutStudents.css'
import Changelog from './pages/Changelog'
import '../src/style/Changelog.css'
import Contact from './pages/Contact'
import '../src/style/Contact.css'
import RestrictedPage from './pages/RestrictedPage'
import '../src/style/RestrictedPage.css'
import Mathematics from './pages/Mathematics'
import '../src/style/Mathematics.css'
import Licenses from './pages/Licenses'
import OurProject from './pages/OurProject'
import '../src/style/Licenses.css'  
import '../src/style/OurProject.css'




function App() {

  return (
    <>

      <Eror />
      <Services />
      <AboutStudents />
      <Changelog />
      <Contact />
      <RestrictedPage />
      <Mathematics />
      <Licenses />


      <OurProject/>

    </>









  )
}

export default App
