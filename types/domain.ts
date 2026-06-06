export type UserRole = "garage" | "technician"

export type JobCategory =
  | "auto_glass_install"
  | "auto_glass_repair"
  | "car_window_film"
  | "building_film"
  | "wrap_ppf"

export type JobStatus =
  | "draft"
  | "open"
  | "bidding_closed"
  | "accepted"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "disputed"

export type BidStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "withdrawn"
  | "expired"

export type NotificationType =
  | "new_bid"
  | "bid_accepted"
  | "bid_rejected"
  | "job_assigned"
  | "job_completed"
  | "job_cancelled"
  | "bid_outbid"

export interface GeoPoint {
  lat: number
  lng: number
}

export interface Profile {
  id: string
  role: UserRole
  full_name: string
  phone?: string
  avatar_url?: string
  line_id?: string
  created_at: string
  updated_at: string
}

export interface GarageProfile {
  id: string
  business_name: string
  tax_id?: string
  address_text?: string
  province: string
  district?: string
  subdistrict?: string
  location_name?: string
  is_verified: boolean
  rating_avg: number
  rating_count: number
}

export interface TechnicianProfile {
  id: string
  bio?: string
  years_experience: number
  province: string
  service_radius_km: number
  categories: JobCategory[]
  is_available: boolean
  rating_avg: number
  rating_count: number
  total_jobs_won: number
  // Joined from profiles
  full_name?: string
  avatar_url?: string
  // Computed
  distance_km?: number
}

export interface JobCategoryMeta {
  id: JobCategory
  name_th: string
  name_en: string
  description?: string
  icon_name?: string
}

export interface Job {
  id: string
  garage_id: string
  category: JobCategory
  title: string
  description?: string
  vehicle_make?: string
  vehicle_model?: string
  vehicle_year?: number
  vehicle_color?: string
  budget_max: number
  budget_min?: number
  location_name: string
  province: string
  preferred_date?: string
  preferred_time_start?: string
  preferred_time_end?: string
  bid_deadline: string
  status: JobStatus
  accepted_bid_id?: string
  image_urls: string[]
  view_count: number
  bid_count: number
  created_at: string
  updated_at: string
  // Computed on query
  distance_km?: number
  lowest_bid?: number
  // Joined
  garage?: GarageProfile & { full_name: string }
}

export interface Bid {
  id: string
  job_id: string
  technician_id: string
  amount: number
  message?: string
  estimated_hours?: number
  can_start_date?: string
  distance_km?: number
  status: BidStatus
  created_at: string
  updated_at: string
  // Joined
  technician?: TechnicianProfile
}

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  body?: string
  data: Record<string, string>
  is_read: boolean
  created_at: string
}

// Form types
export interface PostJobFormData {
  category: JobCategory
  title: string
  description?: string
  vehicle_make?: string
  vehicle_model?: string
  vehicle_year?: number
  vehicle_color?: string
  budget_max: number
  budget_min?: number
  location: GeoPoint
  location_name: string
  province: string
  preferred_date?: string
  bid_deadline: string
  image_urls?: string[]
}

export interface PlaceBidFormData {
  amount: number
  message?: string
  estimated_hours?: number
  can_start_date?: string
  bid_location: GeoPoint
}
