import { ReadParams, ReadEntry } from "../types/read-batching"
import { item } from "../prisma/generated/prisma/client"

export const readQueue = new Map<string, ReadEntry<item[]>>()

export const queueRead = (params: ReadParams) => {
    const key = JSON.stringify(params)

    return new Promise<item[]>((resolve, reject) => {
        const existing = readQueue.get(key)

        if (existing) {
            existing.resolvers.push(resolve)
            existing.rejecters.push(reject)
            return
        }

        readQueue.set(key, {
            params,
            resolvers: [resolve],
            rejecters: [reject],
        })
    })
}