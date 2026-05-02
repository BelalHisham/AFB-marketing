import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface ContactFormData {
  name: string
  email: string
  phone: string
  practiceName: string
  practiceType: string
  website: string
  locations: string
  goal: string
  budget: string
  message: string
}

export async function POST(request: Request) {
  try {
    const body: ContactFormData = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.practiceName || !body.goal || !body.budget) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Send email to your address
    const emailResponse = await resend.emails.send({
      from: 'noreply@afbmarketing.com',
      to: 'afbmarketing26@gmail.com',
      subject: `New Contact Form Submission from ${body.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">New Contact Form Submission</h2>
          
          <h3 style="color: #555; margin-top: 20px;">About You</h3>
          <p><strong>Name:</strong> ${body.name}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Phone:</strong> ${body.phone || 'Not provided'}</p>
          
          <h3 style="color: #555; margin-top: 20px;">About Their Practice</h3>
          <p><strong>Practice Name:</strong> ${body.practiceName}</p>
          <p><strong>Practice Type:</strong> ${body.practiceType || 'Not specified'}</p>
          <p><strong>Number of Locations:</strong> ${body.locations}</p>
          <p><strong>Website:</strong> ${body.website || 'Not provided'}</p>
          
          <h3 style="color: #555; margin-top: 20px;">Goals & Budget</h3>
          <p><strong>Primary Goal:</strong> ${body.goal}</p>
          <p><strong>Monthly Budget:</strong> ${body.budget}</p>
          
          <h3 style="color: #555; margin-top: 20px;">Additional Message</h3>
          <p>${body.message || 'No additional message'}</p>
          
          <hr style="margin-top: 30px; border: none; border-top: 1px solid #ddd;">
          <p style="color: #999; font-size: 12px; margin-top: 20px;">This email was sent from your AFB Marketing website contact form.</p>
        </div>
      `,
    })

    if (emailResponse.error) {
      console.error('Resend error:', emailResponse.error)
      return Response.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }

    // Optionally send confirmation email to the user
    await resend.emails.send({
      from: 'noreply@afbmarketing.com',
      to: body.email,
      subject: 'We Received Your Message - AFB Marketing',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Thank you for contacting AFB Marketing!</h2>
          
          <p>Hi ${body.name},</p>
          
          <p>We&apos;ve received your inquiry and appreciate you reaching out. Our team will review your information and get back to you within 24 hours to schedule your free strategy call.</p>
          
          <p style="margin-top: 30px;">In the meantime, if you have any questions, feel free to reply to this email or contact us at hello@afbmarketing.com.</p>
          
          <p style="margin-top: 30px;">Best regards,<br/>The AFB Marketing Team</p>
          
          <hr style="margin-top: 30px; border: none; border-top: 1px solid #ddd;">
          <p style="color: #999; font-size: 12px; margin-top: 20px;">This is an automated response. Please do not reply to this email.</p>
        </div>
      `,
    })

    return Response.json(
      { success: true, message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
