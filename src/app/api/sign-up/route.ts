import dbConnect from '@/lib/dbConnect'
import UserModel from '@/model/User'
import bcrypt from 'bcryptjs'

import { sendVerificationEmail } from '@/helpers/sendVerificationEmail'
import { date } from 'zod'

export async function POST(request: Request) {
    await dbConnect()

    try {
        const { username, email, password } = await request.json()

        const existingUserVerifiedByUsername = await UserModel.findOne({ 
            username,
            verified: true
        })

        if(existingUserVerifiedByUsername) {
            return Response.json({
                success: false,
                message: "Username already exist."
            }, {status: 400})
        }

        const existingUserByEmail = await UserModel.findOne({email})

        if(existingUserByEmail){
            true;
        } else {
            const hashedPassword = await bcrypt.hash(password, 10)
            const expiryDate = new Date
            expiryDate.setHours(expiryDate.getHours() + 1)

        }

    }
    catch (error) {
        console.log('Error registering user:', error)
        return Response.json(
            {
                success: false,
                message: 'Failed to register user'
            },
            {
                status: 500
            }
        )

    }

}
