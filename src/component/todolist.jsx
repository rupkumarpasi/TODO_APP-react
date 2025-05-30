import React, { useState } from 'react'

export default function Todolist(props) {


  return (
   <>
      <li className='list'>   
<p>{props.index + 1} {props.input}</p>
<div className="icon">
    <i className="fa-solid fa-trash icon-delete" style={{cursor : 'pointer'}} onClick={()=>props.deletelist(props.index)}></i>
</div>
   </li>
 
 
   </>

  )
}
