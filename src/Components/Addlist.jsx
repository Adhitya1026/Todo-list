import TodoList from "./Todo_list";
function Addlistitem({listitem,handeldelete}){


    return(
       <div>
        {listitem.map((item,index)=>(
                        <div className="">
                                <li key={index} className="flex justify-between mt-3  rounded-lg p-2 bg-white shadow-2xl">
                                     <p>{index+1}. {item}</p>
                                     <button className=" text-red-400" onClick={()=>handeldelete(index)}>Delete</button>
                                </li>
                            </div>
                                   
    
                            )
                        )
                            }
       </div>
                            
    )
}

export default Addlistitem;
