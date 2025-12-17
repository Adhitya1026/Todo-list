import { Link , useNavigate} from "react-router-dom";
import { useState } from "react";
function Login({userinput,setCurrentuser}){

const[sUsername,setSusername]=useState ("");
const[sPassword,setSpassword]=useState ("");
const[ruser,setRuser]=useState (true);
const navigate =useNavigate();

function handelUsername(e){
    setSusername(e.target.value);
    
}

function handelPassword(e){
    setSpassword(e.target.value);
    
}

function handelSubmit(e){

    e.preventDefault();
     const success = userinput.some(item => 
    item.username === sUsername && item.password === sPassword
  );
  

  if(success){
    setRuser(true);
    setCurrentuser(sUsername);
    navigate("/Actodo");
    
  } else {
    setRuser(false);
  }
}
    return(
                <div className="header-container">
                    <div>
                    <h1 className="text-4xl font-bold">Hey!</h1>
                    {ruser ? <p>I help you manage your activities after you login ;)</p> : <p className="text-red-600">Invalid username or password</p>}
                    </div>

                    <div >
                        <form  onSubmit={handelSubmit} className="mt-6 flex flex-col gap-4 w-full max-w-50">
                            <input type="text" placeholder="Username" className="border rounded py-1 px-2" onChange={handelUsername}/>
                            <input type="password" placeholder="Password" className="border rounded py-1 px-2" onChange={handelPassword}/>
                            <button className=" w-25 py-1.5 rounded-3xl bg-purple-300" type="submit"> LOGIN </button>
                        </form>
                    </div>

                    <div className="mt-4">
                        <p>Dont have an account ? <Link to="/signup" className="underline">Sign up</Link></p>
                    </div>
                 </div>
    )
}

export default Login;