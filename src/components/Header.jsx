import React from 'react'
import './styles/Header.css';


function Header({estilos, titulo, texto, tamano, emoji}) {
  return (
    <header>
    <div>{titulo}</div>
    <div>{texto}</div>
    </header>
  )
}

export default Header