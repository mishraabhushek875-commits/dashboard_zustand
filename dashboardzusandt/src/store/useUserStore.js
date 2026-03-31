import {create} from 'zustand';
import axios from 'axios';

const API="https://jsonplaceholder.typicode.com/users";

export const useUserStore=create((set)=>({  
  users:[],
  loading:false,
  error:null,

  //GET users 
  fetchUsers:async ()=>{
    set({loading:true});
    try{
      const res = await axios.get(API);
      set({users:res.data,loading:false});
    }catch(err){
      set({error:"Failed to fetch users",loading:false});
    }
    
  },

  //ADD USERS
  addUser:async (user)=>{
    try{
const res=await axios.post(API,user);
set((state)=>({
  users:[...state.users,res.data],
}));
    }catch(err){
console.log(err);
    }
  },

  //DELETE USER
  deleteUser:async (id)=>{
    try{
await axios.delete(`${API}/${id}`);
set((state)=>({
   users: state.users.filter((u) => u.id !== id),
}))
    }catch(err){
      console.log(err);

    }
  },



}));