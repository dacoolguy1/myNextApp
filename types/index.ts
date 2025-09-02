// User types
export interface User {
  id: string
  email: string
  username: string
  firstName?: string
  lastName?: string
  avatarUrl?: string
  createdAt: Date
  updatedAt: Date
}

export interface AuthUser extends User {
  role: 'user' | 'admin'
  isEmailVerified: boolean
}

// Poll types
export interface PollOption {
  id: string
  text: string
  votes: number
  pollId: string
}

export interface Poll {
  id: string
  title: string
  description?: string
  options: PollOption[]
  createdBy: string
  createdAt: Date
  updatedAt: Date
  expiresAt?: Date
  isActive: boolean
  allowMultipleVotes: boolean
  isPublic: boolean
  slug: string
  totalVotes: number
  category?: string
}

export interface PollWithCreator extends Poll {
  creator: Pick<User, 'id' | 'username' | 'avatarUrl'>
}

export interface Vote {
  id: string
  pollId: string
  optionId: string
  userId: string
  createdAt: Date
}

// Form types
export interface LoginForm {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterForm {
  email: string
  username: string
  password: string
  confirmPassword: string
  firstName?: string
  lastName?: string
}

export interface CreatePollForm {
  title: string
  description?: string
  options: string[]
  expiresAt?: Date
  allowMultipleVotes: boolean
  isPublic: boolean
  category?: string
}

export interface UpdatePollForm extends Partial<CreatePollForm> {
  id: string
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Filter and search types
export interface PollFilters {
  category?: string
  isActive?: boolean
  createdBy?: string
  search?: string
  sortBy?: 'createdAt' | 'totalVotes' | 'title'
  sortOrder?: 'asc' | 'desc'
}

export interface PaginationParams {
  page?: number
  limit?: number
}

// Component prop types
export interface PollCardProps {
  poll: Poll | PollWithCreator
  showCreator?: boolean
  showVoteCount?: boolean
  onVote?: (pollId: string, optionId: string) => void
  className?: string
}

export interface AuthFormProps {
  onSubmit: (data: LoginForm | RegisterForm) => void
  isLoading?: boolean
  error?: string
}

// Context types
export interface AuthContextType {
  user: AuthUser | null
  isLoading: boolean
  login: (credentials: LoginForm) => Promise<void>
  register: (userData: RegisterForm) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
}

export interface PollContextType {
  polls: Poll[]
  isLoading: boolean
  createPoll: (pollData: CreatePollForm) => Promise<Poll>
  updatePoll: (pollData: UpdatePollForm) => Promise<Poll>
  deletePoll: (pollId: string) => Promise<void>
  votePoll: (pollId: string, optionId: string) => Promise<void>
  fetchPolls: (filters?: PollFilters & PaginationParams) => Promise<void>
  fetchUserPolls: (userId: string) => Promise<void>
}

// Utility types
export type PollStatus = 'active' | 'expired' | 'draft'
export type UserRole = 'user' | 'admin'
export type SortOrder = 'asc' | 'desc'

// Error types
export interface ValidationError {
  field: string
  message: string
}

export interface ApiError {
  status: number
  message: string
  errors?: ValidationError[]
}
