import { create } from 'zustand'

export interface Item {
    id: number
    color: string
}

interface SelectionStore {
    selectedItems: Item[]
    selectedMap: Map<number, Item>

    select: (item: Item) => void
    unselect: (id: number) => void
    reset: () => void
    isSelected: (id: number) => boolean
    setSelectedItems: (items: Item[]) => void
}

export const useSelectionStore = create<SelectionStore>((set, get) => ({
    selectedItems: [],
    selectedMap: new Map(),

    select: (item) =>
        set(state => {
            if (state.selectedMap.has(item.id)) return state

            const nextItems = [...state.selectedItems, item]
            const nextMap = new Map(state.selectedMap)
            nextMap.set(item.id, item)

            return {
                selectedItems: nextItems,
                selectedMap: nextMap,
            }
        }),

    unselect: (id) =>
        set(state => {
            if (!state.selectedMap.has(id)) return state

            const nextItems = state.selectedItems.filter(i => i.id !== id)
            const nextMap = new Map(state.selectedMap)
            nextMap.delete(id)

            return {
                selectedItems: nextItems,
                selectedMap: nextMap,
            }
        }),

    reset: () => ({
        selectedItems: [],
        selectedMap: new Map(),
    }),

    isSelected: (id) => get().selectedMap.has(id),

    setSelectedItems: (items) =>
        set({
            selectedItems: items,
            selectedMap: new Map(items.map(i => [i.id, i])),
        }),
}))
