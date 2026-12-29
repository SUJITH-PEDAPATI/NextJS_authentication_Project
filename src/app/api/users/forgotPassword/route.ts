import User from "@/models/userModel";
import {connect} from "@/dbConfig/dbConfig";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { sendEmail } from "@/helpers/mailer";
import jwt from "jsonwebtoken";
export async function POST(request: NextRequest){
    try{
        await connect();
        const reqBody = await request.json();
        const {email} = reqBody;
        console.log(reqBody);
        const user = await User.findOne({email});
        if (!user){
            return NextResponse.json(
                {error: "User Not Found"},
                {status: 404}
            )
        }

        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email,
        }
        const token = await jwt.sign(tokenData,process.env.TOKEN_SECRET!,{expiresIn: "1d"});

        await sendEmail({
            email,
            emailType: "RESET",
            userId: user._id,
        })

        return NextResponse.json({
            message: "Email Sent Successfully!",
            success: true,
        })
    }catch(error: any){
        return NextResponse.json(
            {error: "Error Occured!" + error.message},
            {status: 404}
        )
    }
}