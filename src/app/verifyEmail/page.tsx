/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

export default function verifyEmailPage(){
    const [token,setToken] = useState("");
    const [verified,setVerified] = useState(false);
    const [error,setError] = useState(false);
    const hasRequested = useRef(false);

    const verifyUserEmail = async() => {
        try{
            await axios.post("/api/users/verifyEmail", {token})
            setVerified(true);
        }catch(error: any){
            setError(true);
            console.log(error.response?.data?.error || error.message);
        }
    }

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const urlToken = params.get("token");
        setToken(urlToken || "");
    },[]);

    useEffect(() => {
        if(token.length > 0 && !hasRequested.current) {
            hasRequested.current = true;
            verifyUserEmail();
        }
    },[token]);

    return(
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
            <div className="sakura-glass-card w-full max-w-lg rounded-3xl p-8 sm:p-10 flex flex-col items-center text-center">
                <span className="sakura-float mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200/90 to-amber-100/80 border border-white/80 shadow-sm text-rose-600 text-3xl">
                    ✿
                </span>
                <h1 className="text-3xl font-semibold tracking-tight text-[#2d1f24] mb-2">
                    Verify Email
                </h1>
                <p className="text-sm text-[#6d555e] mb-5">
                    Confirming your spring blossom token
                </p>
                <hr className="sakura-divider mb-5" />
                <h2 className="w-full break-all px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-100/80 via-rose-100/80 to-amber-100/80 border border-rose-200/70 text-[#5c3024] text-xs sm:text-sm font-mono shadow-inner mb-6">
                    {token ? `${token}`:"No Token"}
                </h2>

                {verified && (
                    <div className="w-full flex flex-col items-center gap-4 p-5 rounded-2xl bg-emerald-50/75 border border-emerald-200/80 backdrop-blur-md shadow-sm">
                        <h2 className="text-xl font-semibold text-[#2d5b3e]">Email Verified</h2>
                        <Link
                            href="/login"
                            className="sakura-btn-matcha inline-flex items-center justify-center px-8 py-2.5 rounded-2xl text-sm font-medium tracking-wide"
                        >
                            login
                        </Link>
                    </div>
                )}
                {error && (
                    <div className="w-full p-4 rounded-2xl bg-rose-100/85 border border-rose-300/80 backdrop-blur-md shadow-sm">
                        <h2 className="text-xl font-semibold text-[#9a2a44]">Error</h2>
                    </div>
                )}
            </div>
        </div>
    )
}