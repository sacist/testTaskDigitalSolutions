'use client'
import styled from 'styled-components'
import { LeftPanel } from './left-panel'
import { RightPanel } from './right-panel'




export const Layout = () => (
    <Grid>
        <LeftPanel />
        <RightPanel />
    </Grid>
)
const Grid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    padding: 16px;
    height: 95vh;
    `