"use client"

import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react"
import toast, { Toaster } from "react-hot-toast";

export default function forgotPassword(){
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const router = useRouter();
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [loading,setLoading] = useState(false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [user,setUser] = useState({
        email: "",
    });

    const onForgotPassword = async() => {
        try{
            setLoading(true);
            const response = await axios.post("/api/users/forgotPassword", user);
            console.log(response);
            toast.success("SuccessFully Sent Email");
        }
        catch(error: any){
            console.log("Error Occured",error.message);
            toast.error(error.message);
        }
        finally{
            setLoading(false)
        }
    }
    return(
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
            <div className="sakura-glass-card w-full max-w-md rounded-3xl p-8 sm:p-10 flex flex-col items-stretch">
                <div className="flex flex-col items-center text-center mb-6">
                    <span className="sakura-float mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100/90 to-rose-200/80 border border-white/80 shadow-sm text-rose-600 text-2xl">
                        ✿
                    </span>
                    <h1 className="text-3xl font-semibold tracking-tight text-[#2d1f24]">
                        {loading?"Processing":"Forgot Password"}
                    </h1>
                    <p className="mt-1 text-sm text-[#6d555e]">
                        Enter your email and we will send a gentle reset link
                    </p>
                </div>
                <hr className="sakura-divider mb-6" />

                <label htmlFor="newPassword" className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#7d495a]">
                    Email
                </label>
                <input 
                    className="sakura-input w-full px-4 py-3.5 rounded-2xl mb-6 text-sm"
                    type="text"     
                    id="email"
                    onChange={(e) => setUser({...user,email: e.target.value})}
                    placeholder="email"
                />
                <button
                    onClick={onForgotPassword}
                    className="sakura-btn-primary w-full py-3.5 px-5 rounded-2xl font-medium text-sm tracking-wide cursor-pointer"
                >
                    Submit
                </button>
            </div>
        </div>
    )
}