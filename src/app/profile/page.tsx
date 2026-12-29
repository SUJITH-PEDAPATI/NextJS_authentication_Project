"use client"

import axios from "axios"
import Link from "next/link"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import { useState } from "react"


export default function ProfilePage(){
    const router = useRouter()
    const [data,setData] = useState("nothing")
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

    const getUserDetails = async() => {
        try {
            const response = await axios.get('/api/users/meUser');
            console.log(response.data);
            setData(response.data.data._id);
        } catch (error: any) {
            console.log("Error Occured!", error);
            toast.error(error.message);
        }
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
            <div className="sakura-glass-card w-full max-w-md rounded-3xl p-8 sm:p-10 flex flex-col items-center text-center">
                <span className="sakura-float mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200/90 to-amber-100/80 border border-white/80 shadow-sm text-rose-600 text-3xl">
                    ✿
                </span>
                <h1 className="text-3xl font-semibold tracking-tight text-[#2d1f24]">
                    Profile
                </h1>
                <p className="mt-1 text-sm text-[#6d555e] mb-5">
                    Profile Page
                </p>
                <hr className="sakura-divider mb-5" />
                <h2 className="w-full break-all px-4 py-3.5 rounded-2xl bg-gradient-to-r from-rose-100/85 via-amber-50/90 to-rose-100/85 border border-rose-200/80 text-[#91304d] text-sm font-mono shadow-inner mb-6 transition-all hover:border-rose-300">
                    {data === "nothing"? "Nothing": <Link href={`/profile/${data}`} className="underline underline-offset-4 hover:text-[#631c32] transition-colors">{data}</Link>}
                </h2>
                <hr className="sakura-divider mb-5" />
                <button
                    className="sakura-btn-primary w-full py-3.5 px-5 rounded-2xl mb-3 text-sm font-medium tracking-wide cursor-pointer"
                    onClick={logOut}
                >
                    Log Out
                </button>
                <button
                    className="sakura-btn-matcha w-full py-3.5 px-5 rounded-2xl text-sm font-medium tracking-wide cursor-pointer"
                    onClick={getUserDetails}
                >
                    Get User Details
                </button>
            </div>
        </div>
    )
}