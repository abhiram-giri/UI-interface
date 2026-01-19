import React from 'react'
import Section1 from './component/Section1/Section1.jsx'
import Section2 from './component/Section2/Section2.jsx'

const App = () => {
  const users=[
    {
      img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"Hellow I am John Doe, a web developer with a passion for creating stunning websites.",
      color: "blue",
      tag: "Satisfied",
    },
    {
      img:"https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"Hellow I am John Doe, a web developer with a passion for creating stunning websites.",
      color: "green",
      tag: "Underserved",
    },
    {
      img:"https://images.unsplash.com/photo-1762341117487-dbc411bcf574?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"Hellow I am John Doe, a web developer with a passion for creating stunning websites.",
      color: "lightseagreen",
      tag: "Underbanked",
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}

export default App