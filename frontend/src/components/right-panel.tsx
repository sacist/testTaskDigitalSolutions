'use client'
import { useEffect, useRef, useState } from 'react'
import { Panel, SearchInput, List } from './panel'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove, } from '@dnd-kit/sortable'
import { SortableItem } from './sortable-item'
import { useSelectionStore } from '@/store/selection-store'
import { API_URL } from '@/shared/constants'
import { Item } from '@/store/selection-store'
import { SearchBar } from './search-range'

const LIMIT = 20

export const RightPanel = () => {
    const [query, setQuery] = useState('')
    const [fromId,setFromId]=useState<string>('')
    const [toId,setToId]=useState<string>('')
    
    const offsetRef = useRef(0)
    const loadingRef = useRef(false)
    const queryRef = useRef('')
    const sentinelRef = useRef<HTMLDivElement | null>(null)

    const selectedItems = useSelectionStore(s => s.selectedItems)
    const setSelectedItems = useSelectionStore(s => s.setSelectedItems)

    const fetchItems = async (reset = false) => {
        if (loadingRef.current) return
        loadingRef.current = true

        const offset = reset ? 0 : offsetRef.current

        const res = await fetch(
            `${API_URL}/items/selected?offset=${offset}&limit=${LIMIT}&fromId=${fromId}&toId=${toId}`
        )
        const data: { items: Item[] } = await res.json()
        const items = data.items
        if (items.length === 0) {
            loadingRef.current = false
            return
        }

        const current = useSelectionStore.getState().selectedItems
        setSelectedItems(
            reset
                ? items
                : [...current, ...items]
        )

        offsetRef.current = offset + items.length
        loadingRef.current = false
    }

    useEffect(() => {
        
        queryRef.current = query
        fetchItems(true)
    }, [query])

    useEffect(() => {
        if (!sentinelRef.current) return

        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting) {
                    fetchItems()
                }
            },
            {
                root: null,
                rootMargin: '100px',
                threshold: 0,
            }
        )

        observer.observe(sentinelRef.current)
        return () => observer.disconnect()
    }, [])
    return (
        <Panel>
            <SearchBar 
            fromId={fromId}
            toId={toId}
            setFromId={setFromId}
            setToId={setToId}
            onClick={async () => {
                if (!fromId || !toId) return
                offsetRef.current = 0
                await fetchItems(true)
            }} />
            <DndContext
                collisionDetection={closestCenter}
                onDragEnd={({ active, over }) => {
                    if (!over || active.id === over.id) return

                    const oldIndex = selectedItems.findIndex(
                        i => i.id === active.id
                    )
                    const newIndex = selectedItems.findIndex(
                        i => i.id === over.id
                    )

                    if (oldIndex === -1 || newIndex === -1) return

                    const next = arrayMove(
                        selectedItems,
                        oldIndex,
                        newIndex
                    )

                    setSelectedItems(next)

                    fetch(`${API_URL}/items/reorder`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            order: next.map(i => i.id),
                        }),
                    })
                }}
            >
                <SortableContext
                    items={selectedItems.map(i => i.id)}
                    strategy={verticalListSortingStrategy}>
                    <List>
                        {selectedItems.map(item => (
                            <SortableItem
                                key={item.id}
                                id={item.id}
                                color={item.color}
                            />
                        ))}
                        <div ref={sentinelRef} />
                    </List>
                </SortableContext>
            </DndContext>
        </Panel>
    )
}
