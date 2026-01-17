import styled from 'styled-components'


export const Panel = styled.div`
    border: 1px solid #ccc;
    padding: 12px;
    overflow: auto;
`


export const SearchInput = styled.input`
    width: 5%;
    margin-bottom: 8px;
    padding: 6px;
    border-radius: 6px;
`

export const ListItem = styled.div<{ color: string }>`
    width: 100%;
    background-color: ${props => props.color};
    border-radius: 10px;
    height: 40px;
    opacity: 70%;
    cursor: pointer;
`
export const List=styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`

export const SearchBarContainer=styled.div`
    display: flex;
    font-size: 25px;
    gap: 10px;
    margin-bottom: 20px;
    margin-top: 10px;
`

export const SearchBarButton=styled.button`
    color: white;
    border: none;
    width: 60px;
    padding: 6px;
    background-color: #7bc4ffd2;
    border-radius: 6px;
    height: 31px;
    cursor: pointer;
`