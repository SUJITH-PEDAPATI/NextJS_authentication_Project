import nodemailer from "nodemailer";
import User from '@/models/userModel'
import bcryptjs from "bcryptjs";


export const sendEmail = async({email,emailType,userId}: any) => {
    try{
        // Create a Hashed Token
        const hashedToken = await bcryptjs.hash(userId.toString(),10)

        if (emailType === "VERIFY"){
            await User.findByIdAndUpdate(
                userId,
                {
                    verifyToken: hashedToken,
                    verifyTokenExpiry: Date.now() + 3600000
                }
            )
        }else if ( emailType === "RESET"){
            await User.findByIdAndUpdate(
                userId,
                {
                    forgotPasswordToken: hashedToken,
                    forgotPasswordTokenExpiry: Date.now() + 3600000
                }
            )
        }

        const transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: process.env.MAIL_TRAP_USER,
                pass: process.env.MAIL_TRAP_PASSWORD
            }
        });

        const mailOptions = {
            from : 'srisujithpedapati@gmail.com',
            to: email,
            subject: emailType === "VERIFY"?"Verify your Email":"Reset your Password",
            html: `<p> Click <a href="${process.env.DOMAIN}/${emailType === "VERIFY"?"verifyemail":"updatePassword"}?token=${encodeURIComponent(hashedToken)}">here</a> to ${emailType === "VERIFY"?"Verify your Email":"Reset your Password"}` 
        }

        const mailResponse = await transport.sendMail(mailOptions);
        return mailResponse;

    }catch(error: any){
        throw new Error("Error Occured!", error.message)
    }
}
