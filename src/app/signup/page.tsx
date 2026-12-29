"use client";

import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function SignupPage(){
    const router = useRouter()
    const [user,setUser] = React.useState({
        email: "", // Expected Information!
        password: "",
        username: "",
    });
    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading,setLoading] = React.useState(false);
    const onSignUp = async() => {
        try{
            setLoading(true);
            const response = await axios.post("/api/users/signup", user)
            console.log("SignUp Success",response.data);
            router.push("/login")
            
        }catch(error: any){
            console.log("SignUp Failed!"+error.message);
            toast.error(error.message);
        }finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        if (user.email.length > 0 && user.password.length > 0 && user.username.length > 0){
            setButtonDisabled(false)
        }else{
            setButtonDisabled(true);
        }
    }, [user]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
            <div className="sakura-glass-card w-full max-w-md rounded-3xl p-8 sm:p-10 flex flex-col items-stretch">
                <div className="flex flex-col items-center text-center mb-6">
                    <span className="sakura-float mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200/90 to-amber-100/80 border border-white/80 shadow-sm text-rose-600 text-2xl">
                        ❀
                    </span>
                    <h1 className="text-3xl font-semibold tracking-tight text-[#2d1f24]">
                        {loading ? "Processing":"SignUp"}
                    </h1>
                    <p className="mt-1 text-sm text-[#6d555e]">
                        Create your account for the spring season
                    </p>
                </div>
                <hr className="sakura-divider mb-6" />

                <label htmlFor="username" className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#7d495a]">
                    Username
                </label>
                <input 
                    className="sakura-input w-full px-4 py-3.5 rounded-2xl mb-4 text-sm"
                    type="text"     
                    id="username"
                    value={user.username}
                    onChange={(e) => setUser({...user,username: e.target.value})}
                    placeholder="username"
                />
                <label htmlFor="email" className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#7d495a]">
                    email
                </label>
                <input 
                    className="sakura-input w-full px-4 py-3.5 rounded-2xl mb-4 text-sm"
                    type="text"     
                    id="email"
                    value={user.email}
                    onChange={(e) => setUser({...user,email: e.target.value})}
                    placeholder="email"
                />
                <label htmlFor="password" className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#7d495a]">
                    password
                </label>
                <input 
                    className="sakura-input w-full px-4 py-3.5 rounded-2xl mb-6 text-sm"
                    type="text"     
                    id="password"
                    value={user.password}
                    onChange={(e) => setUser({...user,password: e.target.value})}
                    placeholder="password"
                />
                <button
                    className="sakura-btn-primary w-full py-3.5 px-5 rounded-2xl mb-5 font-medium text-sm tracking-wide cursor-pointer"
                    onClick={onSignUp}
                >{buttonDisabled ? "No SignUp":"SignUp"}</button>
                <hr className="sakura-divider mb-4" />
                <Link
                    href="/login"
                    className="text-center text-sm font-medium text-[#b34263] hover:text-[#7f2842] transition-colors underline-offset-4 hover:underline"
                >
                    Visit Login Page
                </Link>
            </div>
        </div>
    )
}