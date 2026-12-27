import {connect} from "@/dbConfig/dbConfig"
import User from "@/models/userModel"
import { NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs"
import bcrypt from "bcryptjs"
import { sendEmail } from "@/helpers/mailer"

export async function POST(request: NextRequest){
    try{
        await connect();
        const reqBody = await request.json();
        const {username,email,password} = reqBody;
        console.log(reqBody);

        // If User already Exists
        const user = await User.findOne({email})
        if (user){
            return NextResponse.json(
                {error: "User Already Exists"},
                {status: 400}
            )
        }

        // Hashing of the Password
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password,salt)
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });
         // send Verification Email
        
        const saveUser = await newUser.save();
        console.log(saveUser);
        
        await sendEmail({
            email,
            emailType: "VERIFY",
            userId: saveUser._id
        });
        return NextResponse.json({
            message: "User Created Successfully!",
            success: true,
            saveUser
        })

    }catch(error: any){
        return NextResponse.json(
            {error: error.message},
            {status: 500}
        )
    }
}
