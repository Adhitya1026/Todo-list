import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Header from './Components/Header.jsx';
import Card from './Components/Card.jsx';
import TodoList from './Components/Todo_list.jsx';
import Login from './Components/Login_signup/login.jsx';
import Signup from './Components/Login_signup/signup.jsx';

function App() {

  const[userinput,setUserinput] = useState([]);
  const[currentuser,setCurrentuser] = useState(null);
  return (
    <div className="bg-black py-12 px-4 sm:px-8 md:px-16 lg:px-32 xl:px-56 h-screen">
      <div className="bg-[#EFEFEF] p-12 rounded-2xl flex flex-col gap-8">

        <Routes>
          {/* Login Page */}
          <Route path="/" element={<Login userinput={userinput} setCurrentuser={setCurrentuser} />}/>
          <Route path="/signup" element={<Signup userinput={userinput} setUserinput={setUserinput} />}></Route>
          {/* Home Page */}
          <Route
            path="/Actodo"
            element={
              <>
                <Header currentuser={currentuser} />
                <Card />
                <TodoList />
              </>
            }
          />
        </Routes>

      </div>
    </div>
  );
}

export default App;
