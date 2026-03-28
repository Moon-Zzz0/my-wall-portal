import { create } from 'zustand'

type Role = 'guest' | 'friend' | 'hr'

interface RoleState {
  role: Role
  setRole: (role: Role) => void
}

export const useRoleStore = create<RoleState>((set) => ({
  role: 'guest',
  setRole: (role) => set({ role }),
}))