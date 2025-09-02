"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PollCard } from "@/components/polls/poll-card"
import {
  Plus,
  TrendingUp,
  Users,
  BarChart3,
  Clock,
  Eye,
  Vote,
  Calendar,
  Filter,
  Search,
  RefreshCw
} from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Poll, PollWithCreator, PollFilters } from "@/types"

// Mock data - replace with actual API calls
const mockPolls: PollWithCreator[] = [
  {
    id: "1",
    title: "What's your favorite programming language for 2024?",
    description: "Help us understand the current trends in programming languages",
    options: [
      { id: "opt1", text: "JavaScript", votes: 45, pollId: "1" },
      { id: "opt2", text: "Python", votes: 38, pollId: "1" },
      { id: "opt3", text: "TypeScript", votes: 29, pollId: "1" },
      { id: "opt4", text: "Go", votes: 15, pollId: "1" }
    ],
    createdBy: "user1",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
    isActive: true,
    allowMultipleVotes: false,
    isPublic: true,
    slug: "favorite-programming-language-2024",
    totalVotes: 127,
    category: "Technology",
    creator: {
      id: "user1",
      username: "techguru",
      avatarUrl: undefined
    }
  },
  {
    id: "2",
    title: "Best time for team meetings?",
    description: "Let's find the optimal time slot for our weekly team sync",
    options: [
      { id: "opt5", text: "9:00 AM", votes: 12, pollId: "2" },
      { id: "opt6", text: "10:00 AM", votes: 18, pollId: "2" },
      { id: "opt7", text: "2:00 PM", votes: 8, pollId: "2" },
      { id: "opt8", text: "3:00 PM", votes: 22, pollId: "2" }
    ],
    createdBy: "user2",
    createdAt: new Date("2024-01-14"),
    updatedAt: new Date("2024-01-14"),
    isActive: true,
    allowMultipleVotes: true,
    isPublic: false,
    slug: "team-meeting-time",
    totalVotes: 60,
    category: "Business",
    creator: {
      id: "user2",
      username: "projectmanager",
      avatarUrl: undefined
    }
  }
]

const mockStats = {
  totalPolls: 24,
  totalVotes: 1247,
  activePolls: 18,
  totalViews: 5623
}

export default function DashboardPage() {
  const [polls, setPolls] = useState<PollWithCreator[]>(mockPolls)
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<PollFilters>({
    sortBy: "createdAt",
    sortOrder: "desc"
  })

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    // TODO: Implement actual search functionality
  }

  const handleFilterChange = (key: keyof PollFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    // TODO: Implement actual filtering
  }

  const handleVote = async (pollId: string, optionId: string) => {
    // TODO: Implement actual voting logic
    console.log("Voting on poll:", pollId, "option:", optionId)
  }

  const handleShare = (pollId: string) => {
    // TODO: Implement share functionality
    navigator.clipboard.writeText(`${window.location.origin}/polls/${pollId}`)
  }

  const handleBookmark = (pollId: string) => {
    // TODO: Implement bookmark functionality
    console.log("Bookmarking poll:", pollId)
  }

  const refreshPolls = () => {
    setIsLoading(true)
    // TODO: Implement actual refresh logic
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back! Here's what's happening with your polls.
          </p>
        </div>
        <Button asChild className="mt-4 sm:mt-0">
          <Link href="/create-poll">
            <Plus className="mr-2 h-4 w-4" />
            Create Poll
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Polls</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalPolls}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Votes</CardTitle>
            <Vote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalVotes.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+23%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Polls</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.activePolls}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-blue-600">{mockStats.totalPolls - mockStats.activePolls}</span> closed polls
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
          <CardDescription>
            Manage your polls and engagement
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" asChild className="h-20 flex-col">
              <Link href="/create-poll">
                <Plus className="h-6 w-6 mb-2" />
                <span>Create New Poll</span>
              </Link>
            </Button>
            <Button variant="outline" asChild className="h-20 flex-col">
              <Link href="/polls">
                <BarChart3 className="h-6 w-6 mb-2" />
                <span>View All Polls</span>
              </Link>
            </Button>
            <Button variant="outline" asChild className="h-20 flex-col">
              <Link href="/analytics">
                <TrendingUp className="h-6 w-6 mb-2" />
                <span>Analytics</span>
              </Link>
            </Button>
            <Button variant="outline" asChild className="h-20 flex-col">
              <Link href="/profile">
                <Users className="h-6 w-6 mb-2" />
                <span>Profile Settings</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Polls Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Recent Polls</h2>
            <p className="text-gray-600">Your latest polls and community activity</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshPolls}
            disabled={isLoading}
            className="mt-2 sm:mt-0"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search polls..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={filters.category} onValueChange={(value) => handleFilterChange("category", value)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Categories</SelectItem>
                <SelectItem value="Technology">Technology</SelectItem>
                <SelectItem value="Business">Business</SelectItem>
                <SelectItem value="Sports">Sports</SelectItem>
                <SelectItem value="Entertainment">Entertainment</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange("sortBy", value)}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="createdAt">Recent</SelectItem>
                <SelectItem value="totalVotes">Most Voted</SelectItem>
                <SelectItem value="title">Title</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Polls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {polls.map((poll) => (
            <PollCard
              key={poll.id}
              poll={poll}
              showCreator={true}
              showVoteCount={true}
              showResults={false}
              onVote={handleVote}
              onShare={handleShare}
              onBookmark={handleBookmark}
            />
          ))}
        </div>

        {polls.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <BarChart3 className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No polls found</h3>
              <p className="text-gray-600 text-center mb-4">
                Get started by creating your first poll or adjust your search filters.
              </p>
              <Button asChild>
                <Link href="/create-poll">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Poll
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Load More */}
        {polls.length > 0 && (
          <div className="text-center">
            <Button variant="outline">
              Load More Polls
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
