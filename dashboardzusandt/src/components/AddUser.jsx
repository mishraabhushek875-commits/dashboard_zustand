import React from 'react'
import { useUserStore } from '../store/useUserStore';
import { useState } from 'react';

function AddUser() {
  const [name,setName]=useState("");
  const {addUser}=useUserStore();
  return (
    <div>
      <input 
      value={name}
       type="text"
       onChange={(e)=>setName(e.target.value)}
       placeholder='Enter Name'
       />

       <button onClick={() => addUser({ name })}>Add User</button>
    </div>
  )
}

export default AddUser
