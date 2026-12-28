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
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-4xl">Verify Email</h1>
            <h2 className="p-2 bg-orange-500 text-black">{token ? `${token}`:"No Token"}</h2>

            {verified && (
                <div>
                    <h2 className="text-2xl">Email Verified</h2>
                    <Link href="/login">
                        login
                    </Link>
                </div>
            )}
            {error && (
                <div>
                    <h2 className="text-2xl bg-red-500">Error</h2>
                </div>
            )}
        </div>
    )
}