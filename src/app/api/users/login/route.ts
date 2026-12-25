import {connect} from "@/dbConfig/dbConfig"
import User from "@/models/userModel"
import { NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"

export async function POST(request: NextRequest){
    try{
        await connect();
        const reqBody = await request.json();
        const {email,password} = reqBody;
        console.log(reqBody);

        // Check if User exists
        const user = await User.findOne({email})
        if (!user){
            return NextResponse.json(
                {error: "User Does not Exist"},
                {status:400}
            )
        }

        // Check if Password is correct
        const validPassword = await bcryptjs.compare(password,user.password);
        if (!validPassword){
            return NextResponse.json({
                error: "Invalid Password",
                status: 400
            });
        }

        // Create Token Data
        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email
        }

        // Create Token
        const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET!, {expiresIn: "1d"});
        const response = NextResponse.json({
            message: "Login SuccessFul!",
            success: true
        })
        response.cookies.set("token",token,{
            httpOnly: true
        })
        return response;

    }catch(error: any){
        return NextResponse.json(
            {error: error.message},
            {status: 500}
        )
    }
}