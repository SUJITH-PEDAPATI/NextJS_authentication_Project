"use client"

import axios from "axios";
import { set } from "mongoose";
import { useRouter } from "next/navigation";
import React, { useEffect, useReducer, useState } from "react"
import toast from "react-hot-toast";

export default function forgotPassword() {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const router = useRouter();
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [loading, setLoading] = useState(false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [token, setToken] = useState("");
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [buttonDisable, setbuttonDisabled] = useState(false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [user, setUser] = useState({
        newPassword: "",
        confirmPassword: "",
    });
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const urlToken = params.get("token");
        setToken(urlToken || "");
    }, [])
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        if (
            token.length > 0 &&
            user.newPassword.length > 0 &&
            user.newPassword === user.confirmPassword
        ) {
            setbuttonDisabled(false);
        }
        else {
            setbuttonDisabled(true);
        }
    }, [user, token])
    const onupdatePassword = async () => {
        try {
            setLoading(true);
            const response = await axios.patch("/api/users/updatePassword", { ...user, token });
            console.log(response.data);
            toast.success("Update Successful!");
            router.push("/login");
        } catch (error: any) {
            console.log(error.message);
            toast.error(error.message);
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
            <div className="sakura-glass-card w-full max-w-md rounded-3xl p-8 sm:p-10 flex flex-col items-stretch">
                <div className="flex flex-col items-center text-center mb-6">
                    <span className="sakura-float mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200/90 to-amber-100/80 border border-white/80 shadow-sm text-rose-600 text-2xl">
                        ❀
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#2d1f24]">
                        {loading ? "Processing" : "You can Update your password here"}
                    </h1>
                    <p className="mt-1 text-sm text-[#6d555e]">
                        Choose a fresh password for your account
                    </p>
                </div>
                <hr className="sakura-divider mb-6" />

                <label htmlFor="newPassword" className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#7d495a]">
                    New Password
                </label>
                <input
                    className="sakura-input w-full px-4 py-3.5 rounded-2xl mb-4 text-sm"
                    type="text"
                    id="newPassword"
                    onChange={(e) => setUser({ ...user, newPassword: e.target.value })}
                    placeholder="password"
                />
                <label htmlFor="confirmPassword" className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#7d495a]">
                    Confirm Password
                </label>
                <input
                    className="sakura-input w-full px-4 py-3.5 rounded-2xl mb-6 text-sm"
                    type="text"
                    id="confirmPassword"
                    onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
                    placeholder="password"
                />
                <button
                    onClick={onupdatePassword}
                    className="sakura-btn-primary w-full py-3.5 px-5 rounded-2xl font-medium text-sm tracking-wide cursor-pointer"
                >
                    Update Password
                </button>
            </div>
        </div>
    )
}