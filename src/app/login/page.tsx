"use client";

import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function LoginPage(){
    const router = useRouter();
    const [user,setUser] = React.useState({
        email: "", // Expected Information!
        password: "",
    });
    const [buttonDisabled,setbuttonDisabled] = React.useState(false);
    const [loading,setLoading] = React.useState(false);

    useEffect(() => {
        if (user.email.length>0 && user.password.length > 0){
            setbuttonDisabled(false);
        }else{
            setbuttonDisabled(true);
        }
    },[user])

    const onLogin = async() => {
        try{
            setLoading(true);
            const response = await axios.post("/api/users/login", user);
            console.log("Login Success", response.data);

            toast.success("Login Success");
            router.push("/profile");
        }catch(error: any){
            console.log("Login Failed"+ error.message);
            toast.error(error.message)
        }finally{
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
            <div className="sakura-glass-card w-full max-w-md rounded-3xl p-8 sm:p-10 flex flex-col items-stretch">
                <div className="flex flex-col items-center text-center mb-6">
                    <span className="sakura-float mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200/90 to-amber-100/80 border border-white/80 shadow-sm text-rose-600 text-2xl">
                        ✿
                    </span>
                    <h1 className="text-3xl font-semibold tracking-tight text-[#2d1f24]">
                        {loading? "Processing":"Login"}
                    </h1>
                    <p className="mt-1 text-sm text-[#6d555e]">
                        Welcome back under the spring blossoms
                    </p>
                </div>
                <hr className="sakura-divider mb-6" />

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
                    className="sakura-btn-primary w-full py-3.5 px-5 rounded-2xl mb-3 font-medium text-sm tracking-wide cursor-pointer"
                    onClick={onLogin}
                >Login Here</button>
                <button className="sakura-btn-ghost w-full py-2.5 px-4 rounded-2xl mb-5 text-sm font-medium cursor-pointer">
                    <Link href="/forgotPassword" className="block w-full h-full"> Forgot Password </Link>
                </button>
                <hr className="sakura-divider mb-4" />
                <Link
                    href="/signup"
                    className="text-center text-sm font-medium text-[#b34263] hover:text-[#7f2842] transition-colors underline-offset-4 hover:underline"
                >
                    Visit SignUp Page
                </Link>
            </div>
        </div>
    )
}