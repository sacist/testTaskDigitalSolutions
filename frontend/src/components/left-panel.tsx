'use client'
import { useEffect, useRef, useState } from 'react'
import { Panel, ListItem, List } from './panel'
import { API_URL } from '@/shared/constants'
import { useSelectionStore } from '@/store/selection-store'
import { Item } from '@/store/selection-store'
import { SearchBar } from './search-range'
const LIMIT = 20


export const LeftPanel = () => {
    const [items, setItems] = useState<Item[]>([])
    const [fromId,setFromId]=useState<string>('')
    const [toId,setToId]=useState<string>('')

    const offsetRef = useRef(0)
    const loadingRef = useRef(false)
    const selectedIMap = useSelectionStore(s => s.selectedMap)
    const select = useSelectionStore(s => s.select)
    const sentinelRef = useRef<HTMLDivElement | null>(null)
    

    const fetchItems = async (reset = false) => {
        if (loadingRef.current) return
        loadingRef.current = true

        const offset = reset ? 0 : offsetRef.current

        const res = await fetch(
            `${API_URL}/items?offset=${offset}&limit=${LIMIT}&fromId=${fromId}&toId=${toId}`
        )
        const data: { items: Item[] } = await res.json()
        const items = data.items
        setItems(prev => (reset ? items : [...prev, ...items]))
        offsetRef.current = offset + items.length

        loadingRef.current = false
    }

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
        <Panel
            onScroll={e => {
                const el = e.currentTarget
                if (el.scrollTop + el.clientHeight >= el.scrollHeight - 10) {
                    fetchItems()
                }
            }}>
            <SearchBar 
            fromId={fromId}
            toId={toId}
            setFromId={setFromId}
            setToId={setToId}
            onClick={async () => {
                if (!fromId || !toId) return
                offsetRef.current = 0
                await fetchItems(true)
                if (items.length < 20) {
                    fetchItems()
                }
            }} />
            <List>
                {items
                    .filter(i => !selectedIMap.has(i.id))
                    .map(i => (
                        <div
                            key={i.id}
                            onClick={() => {
                                select(i)
                                fetch(`${API_URL}/items/select`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ item: i }),
                                })
                            }
                            }>
                            <ListItem color={i.color}></ListItem>
                        </div>
                    ))}
                <div ref={sentinelRef}></div>
            </List>
        </Panel>
    )
}
