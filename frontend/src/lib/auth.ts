import CredentialsProvider from 'next-auth/providers/credentials'
import { apiClient } from './api-client'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          // Call backend auth endpoint
          const response = await apiClient.post('/auth/login', {
            email: credentials.email,
            password: credentials.password,
          })

          if (response.data.user && response.data.token) {
            // Store token in localStorage for API client
            if (typeof window !== 'undefined') {
              localStorage.setItem('auth-token', response.data.token)
            }

            return {
              id: response.data.user.id,
              email: response.data.user.email,
              name: response.data.user.name || response.data.user.email,
              token: response.data.token,
            }
          }
          return null
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id
        token.token = user.token
      }
      return token
    },
    async session({ session, token }: any) {
      session.user.id = token.id as string
      session.user.token = token.token as string
      return session
    },
  },
  pages: {
    signIn: '/signin',
    signUp: '/signup',
  },
}