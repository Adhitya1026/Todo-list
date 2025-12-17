function DeleteActivity(){


    const[listitem,setListitem]=useState([
        {id:1, activity:"Go for a Walk"},
        {id:2, activity:"Read a Book"},
        {id:3, activity:"Practice Coding"}
    ]);

    function handleDelete(){
    }
    return(
        <div>
            <ul>
                    <li className="flex justify-between"> 

                        listitem.map(function(items,index){

                        })
                        
                        <button className="text-red-400" onClick={handleDelete}> Delete</button> </li>
                 </ul>
        </div>
    )
}

export default DeleteActivity;