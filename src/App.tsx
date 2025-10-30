import { useRef } from 'react'
import { gsap } from 'gsap'

function App() {
   // 1. Crear una referencia al elemento del DOM
  const boxRef = useRef<HTMLDivElement>(null)

  const handleClick = () => {
   if(boxRef.current){
    gsap.to(boxRef.current, {
    rotation: '+=360',
    duration: 1.0,
    ease: 'power10.out'
    })
   } 
  }

  return (
  <div className="app">
    <div
    ref={boxRef}
    className="box"
    onClick={handleClick}
    ></div>
  </div>
  )
}

export default App
