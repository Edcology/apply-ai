'use client';

import { SignUpForm } from "@/components/ui/auth/SignUpForm";
import LoadingSpinner from "@/components/ui/loading-spinner";
import Link from "next/link";
import { Suspense } from 'react';

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="max-w-md w-full p-6 border rounded-xl shadow">
        <h1 className="text-blue-600 font-bold text-center text-4xl mb-8">ApplyAI</h1>
        <h2 className="text-2xl text-center">Create an Account</h2>
        <Suspense fallback={<LoadingSpinner />}>
          <SignUpForm />
        </Suspense>
        <p className="text-center mt-4 text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  )
}
