import User from "@/models/userModel"
import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig"
import bcryptjs from "bcryptjs";


export async function PATCH(request: NextRequest) {
    try {
        await connect();
        const reqBody = await request.json();
        const { newPassword, confirmPassword, token } = reqBody;

        const user = await User.findOne({
            forgotPasswordToken: token,
            forgotPasswordTokenExpiry: { $gt: Date.now() }
        });
        console.log(user)
        if (!user) {
            return NextResponse.json(
                { error: "Invalid or expired token" },
                { status: 400 }
            )
        }
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(newPassword, salt);
        await User.findByIdAndUpdate(
            user._id,
            {
                $set: { password: hashedPassword },
                $unset: { forgotPasswordToken: "", forgotPasswordTokenExpiry: "" },
            },
            { new: true }
        );
        return NextResponse.json({
            message: "Password Updated Successfully!",
            success: true,
        })
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}