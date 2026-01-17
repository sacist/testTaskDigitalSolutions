'use client'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import styled from 'styled-components'
import { ListItem } from './panel'

export const SortableItem = ({ id,color }: { id: number,color:string }) => {
    const { setNodeRef, attributes, listeners, transform, transition } = useSortable({ id })
    const style = { transform: CSS.Transform.toString(transform), transition }

    return (
        <Item color={color} ref={setNodeRef} style={style} {...attributes} {...listeners}>
        </Item>
    )
}

const Item = styled(ListItem)`
    margin-bottom: 4px;
    cursor: grab;
    `

