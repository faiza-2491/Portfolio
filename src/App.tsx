import { BrowserRouter, Route, Routes, Link } from 'react-router'
import Projects from './components/Projects'
import Home from './components/Home'
import './App.css'

function App() {

  return (
    <>
      
      <BrowserRouter>
        <nav>
          <ul>
            <li><Link to = "/">Home</Link></li>
            <li><Link to = "/projects">Projects</Link></li>
          </ul>
        </nav>
        <Routes>
          <Route index element = {<Home />}/>
          <Route path = "projects" element = {<Projects/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
