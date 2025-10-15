// Global types used across the application

export interface BaseQueryFilters {
  // Common filters that can be applied to any entity
  created_after?: string;
  created_before?: string;
  updated_after?: string;
  updated_before?: string;
  is_active?: boolean;
}

export interface BaseQueryOptions {
  // Pagination options
  page?: number;
  limit?: number;
  offset?: number;
  
  // Sorting options
  orderBy?: {
    column: string;
    ascending?: boolean;
  };
  
  // Selection options
  select?: string;
  
  // Search options
  search?: string;
  searchColumns?: string[];
}

export interface QueryResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  meta?: {
    searchTerm?: string;
    filters?: Record<string, any>;
    sortBy?: string;
  };
}

export interface PaginationOptions {
  page: number;
  limit: number;
  orderBy?: {
    column: string;
    ascending?: boolean;
  };
}

export interface DBResponse<T> {
  success: boolean;
  message: string;
  status: number;
  data: T | null;
  error?: string;
}

export interface PageInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export type ResponseCode = 200 | 201 | 400 | 401 | 403 | 404 | 409 | 422 | 500;

// Common error types
export interface APIError {
  code: string;
  message: string;
  details?: any;
}

export interface ValidationError {
  field: string;
  message: string;
  value?: any;
}

// Common entity fields
export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

export interface SoftDeleteEntity extends BaseEntity {
  deleted_at?: string;
}

// User context for RLS
export interface UserContext {
  id: string;
  email: string;
  subscription_plan: 'free' | 'pro' | 'enterprise';
  is_active: boolean;
}

// API response wrapper
export interface APIResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  meta?: {
    pagination?: PageInfo;
    timestamp: string;
    requestId: string;
  };
}

// File upload types
export interface FileUpload {
  file: File | Buffer;
  filename: string;
  contentType: string;
  size: number;
  path: string;
}

export interface UploadedFile {
  id: string;
  filename: string;
  originalName: string;
  contentType: string;
  size: number;
  url: string;
  path: string;
  uploaded_at: string;
  uploaded_by: string;
}

// Cache types
export interface CacheOptions {
  ttl?: number; // Time to live in seconds
  tags?: string[]; // Cache tags for invalidation
  key?: string; // Custom cache key
}

// Metrics types
export interface MetricData {
  name: string;
  value: number;
  labels?: Record<string, string>;
  timestamp?: string;
}

export interface PerformanceMetric {
  operation: string;
  duration: number;
  status: 'success' | 'error';
  metadata?: Record<string, any>;
}

// Rate limiting types
export interface RateLimitConfig {
  windowMs: number;
  max: number;
  message?: string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

export interface RateLimitInfo {
  limit: number;
  remaining: number;
  reset: number;
  retryAfter?: number;
}
