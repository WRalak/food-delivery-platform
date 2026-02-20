export const sendEmail = async ({ to, subject, text }: { 
  to: string
  subject: string
  text: string
}) => {
  try {
    console.log('Email notification sent to:', to, subject)
    // In production, you would use a real email service like SendGrid, Mailgun, or AWS SES
    console.log('Email content:', text)
  } catch (error) {
    console.error('Error sending email:', error)
  }
}

export const sendSMS = async ({ to, message }: { 
  to: string
  message: string
}) => {
  try {
    console.log('SMS notification sent to:', to, message)
    // In production, you would use a service like Twilio
    console.log('SMS content:', message)
  } catch (error) {
    console.error('Error sending SMS:', error)
  }
}
