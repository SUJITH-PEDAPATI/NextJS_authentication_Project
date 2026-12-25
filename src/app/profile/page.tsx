"use client"

import axios from "axios"
import Link from "next/link"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"


export default function ProfilePage(){
    const router = useRouter()
    const logOut = async () => {
        try{
            await axios.get('/api/users/logOut');
            toast.success('LogOut Successful!')
            router.push('/login')
        }catch(error: any){
            console.log("Error Occured!",error);
            toast.error(error.message)
        }
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p>Profile Page</p>
            <hr />
            <button className="bg-blue-500 text-white py-2 px-4 rounded mt-4 cursor-pointer" onClick={logOut}>Log Out</button>
        </div>
    )
}