declare module 'nodemailer' {
  interface Transporter {
    sendMail(options: any): Promise<any>
  }
  
  interface MailOptions {
    from: string
    to: string
    subject: string
    text?: string
    html?: string
  }
}
