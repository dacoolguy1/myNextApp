"use client"

import * as React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  MoreHorizontal,
  Vote,
  Users,
  Calendar,
  Clock,
  Share2,
  Bookmark,
  Eye
} from "lucide-react"
import Link from "next/link"
import { formatRelativeTime, calculatePercentage } from "@/lib/utils"
import type { Poll, PollWithCreator } from "@/types"

interface PollCardProps {
  poll: Poll | PollWithCreator
  showCreator?: boolean
  showVoteCount?: boolean
  showResults?: boolean
  hasVoted?: boolean
  userVote?: string[]
  onVote?: (pollId: string, optionId: string) => void
  onShare?: (pollId: string) => void
  onBookmark?: (pollId: string) => void
  className?: string
  variant?: "default" | "compact" | "detailed"
}

export function PollCard({
  poll,
  showCreator = true,
  showVoteCount = true,
  showResults = false,
  hasVoted = false,
  userVote = [],
  onVote,
  onShare,
  onBookmark,
  className = "",
  variant = "default"
}: PollCardProps) {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [isVoting, setIsVoting] = useState(false)

  const creator = 'creator' in poll ? poll.creator : null
  const isExpired = poll.expiresAt && new Date(poll.expiresAt) < new Date()
  const canVote = poll.isActive && !isExpired && !hasVoted && onVote

  const handleOptionSelect = (optionId: string) => {
    if (!canVote) return

    setSelectedOptions(prev => {
      if (poll.allowMultipleVotes) {
        return prev.includes(optionId)
          ? prev.filter(id => id !== optionId)
          : [...prev, optionId]
      } else {
        return prev.includes(optionId) ? [] : [optionId]
      }
    })
  }

  const handleVote = async () => {
    if (!onVote || selectedOptions.length === 0) return

    setIsVoting(true)
    try {
      for (const optionId of selectedOptions) {
        await onVote(poll.id, optionId)
      }
    } catch (error) {
      console.error("Voting error:", error)
    } finally {
      setIsVoting(false)
      setSelectedOptions([])
    }
  }

  const getOptionPercentage = (optionVotes: number): number => {
    return calculatePercentage(optionVotes, poll.totalVotes)
  }

  const isOptionSelected = (optionId: string): boolean => {
    return selectedOptions.includes(optionId) || userVote.includes(optionId)
  }

  if (variant === "compact") {
    return (
      <Card className={`hover:shadow-md transition-shadow cursor-pointer ${className}`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm truncate">{poll.title}</h3>
              <div className="flex items-center space-x-4 mt-1 text-xs text-muted-foreground">
                <span className="flex items-center">
                  <Users size={12} className="mr-1" />
                  {poll.totalVotes}
                </span>
                <span>{formatRelativeTime(poll.createdAt)}</span>
              </div>
            </div>
            <Badge variant={poll.isActive ? "default" : "secondary"} className="text-xs">
              {poll.isActive ? "Active" : "Closed"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={`hover:shadow-md transition-shadow ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant={poll.isActive ? "default" : "secondary"}>
                {poll.isActive ? "Active" : "Closed"}
              </Badge>
              {poll.category && (
                <Badge variant="outline" className="text-xs">
                  {poll.category}
                </Badge>
              )}
              {isExpired && (
                <Badge variant="destructive" className="text-xs">
                  <Clock size={10} className="mr-1" />
                  Expired
                </Badge>
              )}
            </div>

            <CardTitle className="text-lg leading-tight mb-1">
              <Link href={`/polls/${poll.id}`} className="hover:text-primary transition-colors">
                {poll.title}
              </Link>
            </CardTitle>

            {poll.description && (
              <CardDescription className="text-sm line-clamp-2">
                {poll.description}
              </CardDescription>
            )}
          </div>

          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreHorizontal size={16} />
          </Button>
        </div>

        {showCreator && creator && (
          <div className="flex items-center space-x-2 pt-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={creator.avatarUrl} alt={creator.username} />
              <AvatarFallback className="text-xs">
                {creator.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">
              by {creator.username}
            </span>
            <span className="text-xs text-muted-foreground">
              • {formatRelativeTime(poll.createdAt)}
            </span>
          </div>
        )}
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {poll.options.map((option) => {
            const percentage = getOptionPercentage(option.votes)
            const isSelected = isOptionSelected(option.id)
            const showPercentage = showResults || hasVoted

            return (
              <div key={option.id} className="space-y-2">
                <div
                  className={`
                    relative p-3 rounded-lg border cursor-pointer transition-all
                    ${canVote ? 'hover:bg-muted/50' : ''}
                    ${isSelected ? 'border-primary bg-primary/5' : 'border-border'}
                    ${!canVote ? 'cursor-default' : ''}
                  `}
                  onClick={() => handleOptionSelect(option.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 flex-1 min-w-0">
                      {canVote && (
                        <div className={`
                          w-4 h-4 rounded border-2 flex items-center justify-center
                          ${isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'}
                        `}>
                          {isSelected && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                      )}
                      <span className="text-sm font-medium truncate">
                        {option.text}
                      </span>
                    </div>

                    {showVoteCount && (
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        {showPercentage && (
                          <span className="font-medium">{percentage}%</span>
                        )}
                        <span>({option.votes})</span>
                      </div>
                    )}
                  </div>

                  {showPercentage && (
                    <Progress
                      value={percentage}
                      className="mt-2 h-2"
                    />
                  )}
                </div>
              </div>
            )
          })}

          {canVote && selectedOptions.length > 0 && (
            <Button
              onClick={handleVote}
              disabled={isVoting}
              className="w-full mt-4"
            >
              {isVoting ? (
                <>
                  <Vote className="mr-2 h-4 w-4 animate-spin" />
                  Voting...
                </>
              ) : (
                <>
                  <Vote className="mr-2 h-4 w-4" />
                  Vote ({selectedOptions.length})
                </>
              )}
            </Button>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 mt-4 border-t">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span className="flex items-center">
              <Users size={14} className="mr-1" />
              {poll.totalVotes} votes
            </span>
            {poll.expiresAt && (
              <span className="flex items-center">
                <Calendar size={14} className="mr-1" />
                {isExpired ? 'Expired' : `Ends ${formatRelativeTime(poll.expiresAt)}`}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2"
              onClick={() => onShare?.(poll.id)}
            >
              <Share2 size={14} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2"
              onClick={() => onBookmark?.(poll.id)}
            >
              <Bookmark size={14} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2"
              asChild
            >
              <Link href={`/polls/${poll.id}`}>
                <Eye size={14} />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
