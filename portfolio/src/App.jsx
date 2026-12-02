import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section class="max-w-4xl mx-auto px-4 bg-[#E2E8F0] rounded-b-full w-1/2 aspect-2/1" >
        <h1 class="text-black">Hailie's Portfolio</h1>
      </section>
      <section class="max-w-4xl mx-auto px-4">
        <h1 class="border-2 w-96">Projects</h1>
        <h2>Project 1</h2>
        <p>Description of Project 1</p>
        <h4>Skills</h4>
        <ul>
          <li>Feature 1</li>
          <li>Feature 2</li>
          <li>Feature 3</li>  
        </ul>
        <a src="https://github.com/hjuliano24/hjuliano-lab3.git" target="_blank" rel="noopener noreferrer">
          Repo
        </a>
        <a src="https://hjuliano-lab3-no9x57osa-hjuliano24s-projects.vercel.app/" target="_blank" rel="noopener noreferrer">
          Live
        </a>
        <img src={heroImg} alt="Project 1 Screenshot" />
      </section>
      <section>
        <a src="https://www.linkedin.com/in/hailie-juliano/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a src="https://github.com/hjuliano24" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a src="mailto:hailie.juliano@gmail.com">
          Email
        </a>
      </section>
    </>
  )
}

export default App
