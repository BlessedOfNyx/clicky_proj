import { useState } from 'react'
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import ClickerGame from './pages/ClickerGame'
// import About from './pages/About'
import Contact from './pages/Contact'
import Header from './components/Header'

import './App.css'


function App() {
  return (
    <BrowserRouter>
			<Header/>
      <Routes>
        <Route path='/' element={<ClickerGame />}></Route>
        <Route path='/Contact' element={<Contact />}></Route>

      </Routes>

    </BrowserRouter>
  )
}

export default App
