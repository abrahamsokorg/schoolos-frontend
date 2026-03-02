import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      tokens: null,
      currentSchool: null,

      setAuth: (user, tokens) => {
        localStorage.setItem('access_token', tokens.access)
        localStorage.setItem('refresh_token', tokens.refresh)
        set({ user, tokens })
      },

      setCurrentSchool: (school) => set({ currentSchool: school }),

      logout: () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        set({ user: null, tokens: null, currentSchool: null })
      },

      isAuthenticated: () => !!get().user,

      hasRole: (roles) => {
        const membership = get().currentSchool?.my_role
        if (!membership) return false
        if (typeof roles === 'string') return membership === roles
        return roles.includes(membership)
      },
    }),
    {
      name: 'schoolos-auth',
      partialize: (state) => ({
        user: state.user,
        tokens: state.tokens,
        currentSchool: state.currentSchool,
      }),
    }
  )
)