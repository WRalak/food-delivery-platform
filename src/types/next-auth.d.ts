import { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      role: 'USER' | 'ADMIN' | 'RESTAURANT' | 'DRIVER'
    } & DefaultSession['user']
  }

  interface User {
    id: string
    role: 'USER' | 'ADMIN' | 'RESTAURANT' | 'DRIVER'
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: 'USER' | 'ADMIN' | 'RESTAURANT' | 'DRIVER'
  }
}
