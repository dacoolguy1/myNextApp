"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { RegisterForm } from "@/components/auth/register-form"
import type { RegisterForm as RegisterFormType } from "@/types"

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleRegister = async (userData: RegisterFormType) => {
    setIsLoading(true)
    setError(null)

    try {
      // TODO: Replace with actual registration logic
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Registration failed")
      }

      const data = await response.json()

      // Store authentication token/session if provided
      if (data.token) {
        localStorage.setItem("authToken", data.token)
      }

      // Redirect to dashboard or email verification page
      if (data.requiresEmailVerification) {
        router.push("/verify-email")
      } else {
        router.push("/dashboard")
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred during registration")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Join the community
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Create your account to start creating and participating in polls
          </p>
        </div>

        <RegisterForm
          onSubmit={handleRegister}
          isLoading={isLoading}
          error={error || undefined}
        />
      </div>
    </div>
  )
}
