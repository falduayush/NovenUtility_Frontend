// Backend API configuration
export const API_CONFIG = {
  // Development (local) backend
  LOCAL: "http://localhost:3001/api",
  
  // Production (deployed) backend
  PRODUCTION: "https://novenutility-backend.onrender.com/api",
  
  // Current environment - change this to switch between local and production
  // You can also set NEXT_PUBLIC_API_URL environment variable to override this
  CURRENT: process.env.NEXT_PUBLIC_API_URL || "https://novenutility-backend.onrender.com/api"
}

// Helper function to get the current API base URL
export const getApiBaseUrl = () => API_CONFIG.CURRENT

// Helper function to get the base URL without /api suffix (for downloads)
export const getBaseUrl = () => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || API_CONFIG.CURRENT.replace('/api', '')
  return baseUrl
}

// Environment check
export const isProduction = () => API_CONFIG.CURRENT === API_CONFIG.PRODUCTION
export const isLocal = () => API_CONFIG.CURRENT === API_CONFIG.LOCAL

// Quick switch functions for development
export const switchToLocal = () => {
  if (typeof window !== 'undefined') {
    console.log('Switching to local backend...')
    console.log('To make this permanent, set NEXT_PUBLIC_API_URL=http://localhost:3001/api')
  }
  return API_CONFIG.LOCAL
}

export const switchToProduction = () => {
  if (typeof window !== 'undefined') {
    console.log('Switching to production backend...')
    console.log('To make this permanent, set NEXT_PUBLIC_API_URL=https://novenutility-backend.onrender.com/api')
  }
  return API_CONFIG.PRODUCTION
}
