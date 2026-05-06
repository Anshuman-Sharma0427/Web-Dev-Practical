import React, { createContext, useContext } from 'react'
import Timer from './components/Timer'


const UserContext = createContext()

const Child = () => {
  const user = useContext(UserContext)

  return (
    <div>
      <h2>Nested Child Component</h2>

      <ul>
        {user.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

const App = () => {

  
  const userData = [
    "Anshuman Sharma",
    "BTech CSE AI & ML",
    "KR Mangalam University",
    "React Context API Example"
  ]

  return (
    <>
      
      <h1>Counter Application</h1>

      <Timer />

      <hr />

      
      <h1>Context API</h1>

      <UserContext.Provider value={userData}>
        <Child />
      </UserContext.Provider>
    </>
  )
}

export default App