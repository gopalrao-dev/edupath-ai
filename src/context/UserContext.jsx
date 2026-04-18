// src/context/UserContext.jsx
import React, { createContext, useContext, useState, useCallback } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [profile, setProfile] = useState({
    gpa: '',
    country: '',
    course: '',
    budget: '',
  })

  // useCallback prevents new function reference on every render
  const updateProfile = useCallback((data) => {
    setProfile(prev => ({ ...prev, ...data }))
  }, [])

  return (
    <UserContext.Provider value={{ profile, updateProfile }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser must be used inside UserProvider')
  return ctx
}
