import { useState } from 'react';
import Addlistitem from './Addlist';
function TodoList(){

const[listitem,setListitem]=useState([]);
const[activity,setactivity]=useState ("");

function handleADD(){
    if(activity===""){
        return;
    }
    setListitem([...listitem,activity]);
    setactivity("");
}

function handeldelete(index){
    const newList = listitem.filter((item, i) => i !== index);
    setListitem(newList);
}

    return(
        <div>
           
            <div className=" flex  items-start gap-6 flex-wrap mt-4">
                
                <div className="flex flex-col gap-4">
                <h1 className="text-2xl font-semibold ">Manage Activities</h1>
                <div>
                <input type="text" placeholder=" Enter activity" className="border p-1 rounded  " value={activity} onChange={(e)=>setactivity(e.target.value)}/>
                <button className="bg-black text-white py-1.5 px-2 mx-3 border rounded-2xl text-[14px]" onClick={handleADD}>ADD</button>
                 </div>
                 </div>

                <div className="p-4 bg-purple-200 grow rounded-lg ">
                    <h1 className="text-2xl font-semibold">Today's Activity</h1>
                    <ul>
                        <Addlistitem listitem={listitem} handeldelete={handeldelete}/>
                    </ul>
                 </div>
            </div>
        </div>
    )
}

export default TodoList;