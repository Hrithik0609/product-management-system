import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type CountStore = {
    count: number,
    incrementCounter: () => void
    decrementCounter: () => void
}

export const useCount = create<CountStore>()(
    persist(
        (set, get) => ({
            count: 0,
            incrementCounter: () => set({ count: get().count + 1 }),
            decrementCounter: () => set({ count: get().count - 1 })
        }),
        {
            name: 'count-store-zustand'
        }
    )
)
