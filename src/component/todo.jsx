import React, { useState } from 'react'
import Todolist from './todolist';

export default function Todo(props) {
const [input, setinput]= useState('')
  const [listitem, setlistitem] = useState([])



  let date = new Date();
  let formattedDate = date.toLocaleDateString();

const writetext=(event)=>{
setinput(event.target.value);
}

const handleclick = (event)=>{
    event.preventDefault()
     const trimmedInput = input.trim();

    if(!trimmedInput) {
      alert("Please Enter any text input")
return
    };
    if(listitem.includes(trimmedInput)){
        alert("This prompt is already existing, write another one");
        setinput(' ');
        return;
    };
  setlistitem((prev)=>[...prev, trimmedInput]);
    setinput(' ');
}


const deletelist = (indexToDelete)=>{
    setlistitem((prevList) => prevList.filter((_, index) => index !== indexToDelete));
}

const clearall = ()=>{
    setlistitem([]);
}
  return (
    <>
    <div className='heading'>
     <h1 style={{color : 'white', textAlign: 'center'}}>TODO-APP</h1>
     <p style={{fontSize : '1.3rem', color : 'white', textAlign : 'center'}}>{formattedDate}</p>
     </div>
       <div className='todo-output'>
          
      <input type="text" value={input} className='input' onChange={writetext}/>
      <button type='button' className='button' onClick={handleclick}>+</button>
    </div>
    
    {
        listitem.map((input,index)=>{

            return(
                <>
                <Todolist key={index} input={input} deletelist={()=>deletelist(index)} index={index}/>
 
                </>
  
            )
        })
    }
    
   {

    listitem.length > 0 &&(
<button className="clearall" onClick={clearall}>Clearall</button> 
    )
   }  
    </>
 
  )
}
