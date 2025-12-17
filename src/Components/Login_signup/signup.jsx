import { Link } from "react-router-dom";
import { useState } from "react";
function Signup({userinput,setUserinput}){
const[sUsername,setSusername]=useState ("");
const[sPassword,setSpassword]=useState ("");
    
function handelUsername(e){
    setSusername(e.target.value);}

function handelPassword(e){
    setSpassword(e.target.value);}

    function handelSubmit(e){
        e.preventDefault();
        setUserinput([...userinput,{username:sUsername,password:sPassword}]);
    }
    return(
                <div className="header-container">
                    <div>
                    <h1 className="text-4xl font-bold">Hey!</h1>
                    <p>I help you manage your activities after you Signup ;)</p>
                    </div>

                    <div >
                        <form onSubmit={handelSubmit} className="mt-6 flex flex-col gap-4 w-full max-w-50">
                            <input type="text" placeholder="Username" className="border rounded py-1 px-2" onChange={handelUsername}/>
                            <input type="password" placeholder="Create Password" className="border rounded py-1 px-2" onChange={handelPassword}/>
                             <input type="password" placeholder="Confirm Password" className="border rounded py-1 px-2"/>
                            <button className=" w-25 py-1.5 rounded-3xl bg-orange-400"> SIGN UP </button>
                        </form>
                    </div>

                    <div className="mt-4">
                        <p>have an account ? <Link to="/" className="underline">Login</Link></p>
                    </div>
                 </div>
    )
}

export default Signup;