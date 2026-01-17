import prisma from "../db/prisma"
import { item } from "../prisma/generated/prisma/client"
import { ReadParams } from "../types/read-batching"

const cache = new Map<string, item[]>()


export const getItemWithCache = async (params: ReadParams): Promise<item[]> => {
    const key = JSON.stringify(params)

    if (cache.has(key)) {
        return cache.get(key)!
    }
    const items = await prisma.item.findMany({
        where: params.search,
        skip: params.offset,
        take: params.limit
    })
    cache.set(key,items)
    return items
}

export const invalidateCache=()=>{
    cache.clear()
}