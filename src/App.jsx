import { useSelector } from "react-redux"
import Controls from "./components/Controls"
import Display from "./components/Display"
import Header from "./components/Header"
import Message from "./components/Message"



function App() {

  const privacy=useSelector((store)=>store.privacy)

  return (
    <div className="mx-80 my-40 border border-gray-400 shadow-xs">
      <Header/>

      {privacy?<Message/> : <Display/>}
      <Controls/>
    </div>
  )
}

export default App
