import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: Request) {

  try {

    const { name, email, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      )
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    await transporter.sendMail({

      from: `"Website Contact" <${process.env.EMAIL_USER}>`,

      to: process.env.EMAIL_USER,

      subject: "New Contact Message",

      html: `
        <h2>New Contact Message</h2>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Message:</strong></p>

        <p>${message}</p>
      `
    })

    return NextResponse.json({
      success: true
    })

  } catch (error) {

    console.error("EMAIL ERROR:", error)

    return NextResponse.json(
      { success: false, error: "Email failed" },
      { status: 500 }
    )

  }

}