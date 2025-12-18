import connectDb from "@/lib/db";
import User from "@/model/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request:NextRequest){

    try {

      const {name ,email,password} = await request.json() ;
      await connectDb() ;

      let exituser = await User.findOne({email}) ;

      if(exituser){

        return NextResponse.json({

          message:"User already register "

        },
        {status :400})
      }

      if(password.length < 6){
          return NextResponse.json({
             message:"password must be atleast 6 character"
          },{status:400})
      }

      const hashedpassword = await bcrypt.hash(password,10)

      const user = await User.create({
          name,
          email,
          password : hashedpassword

      })


      return NextResponse.json(user,{status:201})


    } catch (error) {

      return NextResponse.json(
        {message:`register error ${error}`} ,
        {status:400})


    }

}