'use client'
import { SearchInput, SearchBarContainer, SearchBarButton } from "./panel"

interface SearchInputProps {
    onClick: React.MouseEventHandler<HTMLButtonElement>
    fromId:string
    toId:string
    setFromId:React.Dispatch<React.SetStateAction<string>>
    setToId:React.Dispatch<React.SetStateAction<string>>
}


export const SearchBar = ({ onClick,fromId,toId,setFromId,setToId }: SearchInputProps) => {
    return (
        <SearchBarContainer>
            <div>Найти все элементы от id</div>
            <SearchInput
                value={fromId}
                onChange={(e) => setFromId(e.target.value)}
            />
            <div>До</div>
            <SearchInput
                value={toId}
                onChange={(e) => setToId(e.target.value)}
            />
            <SearchBarButton onClick={onClick}>Найти</SearchBarButton>
        </SearchBarContainer>
    )
}