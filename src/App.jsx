import {Routes, Route} from 'react-router-dom'
import Landing from "./Pages/Landing/Landing";
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import About from "./Pages/About";
import TodoList from "./Pages/Todos/TodoList";
import { Toaster } from 'react-hot-toast';
import Home from "./pages/Home/Home";
function App() {
  

  return (
    <>
      <div>
<Routes>
<Route path="/"  element={<Landing/>}/>
<Route path="/home"  element={<Home/>}/>
<Route path="/login"  element={<Login/>}/>
<Route path="/register"  element={<Register/>}/>
<Route path="/about"  element={<About/>}/>
<Route path="/todoList"  element={<TodoList/>}/>

</Routes>
<Toaster/>
      </div>
    </>
  )
}

export default App
