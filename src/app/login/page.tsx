'use client';
import LoginForm from '@/components/ui/auth/LoginForm';
import React from 'react'
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className='max-w-md w-full p-6 border rounded-xl shadow'>
        <h1 className='text-blue-600 font-bold text-center text-4xl mb-8'>ApplyAI</h1>
        <div>
          <p className='text-center mb-4'>Welcome back to ApplyAI</p>
          <LoginForm />
            <p className='text-center mt-4 text-sm text-gray-500'>
                Don&apos;t have an account? <Link href="/signup" className='text-blue-600 hover:underline'>Sign Up</Link>
            </p>
        </div>
      </div>
    </div>
  )
}