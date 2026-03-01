import './App.css'
import Header from './components/Header'
import UserCard from './components/UserCard'

function App() {
  

  return (
    <div>
      
      <Header />
      <h1 style={{
        color: "blue",
        fontFamily: "Arial",
        fontSize: "50px"
      }} >hello world</h1>

    <div className='container' >

    

      <UserCard  
      
      urername={"Donald Trump"}
      userimg={"https://hips.hearstapps.com/hmg-prod/images/gettyimages-2194420718-67d9b4e326598.jpg?crop=0.646xw:0.969xh;0.148xw,0&resize=640:*"}
      bgColor={"#100789"}
      
      />
      <UserCard 
      
      urername={"Barack Obama"} 
      userimg={"https://mastersofscale.com/wp-content/uploads/2022/09/MoS_PresidentBarackObama_colorcutout-800x800.webp"}
      bgColor={"#e30eab"}
      />
      <UserCard 

      urername={"Joe Biden"} 
      userimg={"https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Joe_Biden_presidential_portrait.jpg/960px-Joe_Biden_presidential_portrait.jpg"}
      bgColor={"#b218e6"}


      />
      




    </div>

    </div>


  )
}

export default App
