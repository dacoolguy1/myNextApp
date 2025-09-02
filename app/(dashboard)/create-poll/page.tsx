"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CreatePollForm } from "@/components/polls/create-poll-form"
import type { CreatePollForm as CreatePollFormType } from "@/types"

export default function CreatePollPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleCreatePoll = async (pollData: CreatePollFormType) => {
    setIsLoading(true)
    setError(null)

    try {
      // TODO: Replace with actual API call
      const response = await fetch("/api/polls", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // TODO: Add authorization header
          // "Authorization": `Bearer ${localStorage.getItem("authToken")}`
        },
        body: JSON.stringify(pollData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to create poll")
      }

      const createdPoll = await response.json()

      // Redirect to the created poll or dashboard
      if (createdPoll.id) {
        router.push(`/polls/${createdPoll.id}`)
      } else {
        router.push("/dashboard")
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred while creating the poll")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Poll</h1>
        <p className="text-gray-600">
          Create an engaging poll to gather opinions and insights from the community.
        </p>
      </div>

      <CreatePollForm
        onSubmit={handleCreatePoll}
        isLoading={isLoading}
        error={error || undefined}
      />
    </div>
  )
}
