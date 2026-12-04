const nodemailer = require("nodemailer");
require('dotenv').config()
//create a transporter
let sendemail=async(email,username)=>{
let transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.GMAILUSER,
        pass: process.env.GMAILPASS
    }
});
let messageFormat=
{
    from: process.env.GMAILUSER,
    to: email,
    subject: "Account Creation",
    text: `Hi,${username} your account is created successfully`, // plain text body
    html: "<b>Hi,${username} your account is created successfully</b>"
  }

//send email
await transporter.sendMail(messageFormat)
console.log("Email Send")
}
module.exports=sendemail;