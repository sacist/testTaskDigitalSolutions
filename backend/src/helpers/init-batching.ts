import prisma from "../db/prisma";
import { BatchingMap } from "../types/batching";
import { readQueue } from "./queue-read-batch";
import { getItemWithCache,invalidateCache } from "./cache";

export const batchingMap: BatchingMap = {
    create: [],
    read: [],
    update: [],
}

const flushes = {
    creating: false,
    updating: false
}

const createFlush = async () => {
    if (flushes.creating) return
    flushes.creating = true

    try {
        const batch = batchingMap.create.splice(0, batchingMap.create.length)
        if (!batch || batch.length === 0) return
        const actionsBuffer = []
        for (const action of batch) {
            if (action.type === 'create' || action.type === 'createMany') {
                actionsBuffer.push(action.data)
            }
        }
        const actionsBufferFlat = actionsBuffer.flat()
        await prisma.item.createMany({
            data: actionsBufferFlat
        })
    } catch (e) {
        console.log(e);
    } finally {
        flushes.creating = false
        invalidateCache()
    }
}

const readFlush = async () => {
    const batch = Array.from(readQueue.entries())
    readQueue.clear()
    for (const [_, data] of batch) {
        try {
            const items = await getItemWithCache(data.params)
            data.resolvers.forEach(r => r(items))
        } catch (e) {
            console.log(e);
            data.rejecters.forEach(r => r(e))
        }
    }
}

const updateFlush = async () => {
    if (flushes.updating) return
    flushes.updating = true

    try {
        const batch = batchingMap.update.splice(0, batchingMap.update.length)
        if (!batch || batch.length === 0) return

        for (const action of batch) {
            if (action.type === 'update') {
                await prisma.item.update({
                    where: action.where,
                    data: action.data,
                })
            }

            if (action.type === 'updateMany') {
                await prisma.item.updateMany({
                    where: action.where,
                    data: action.data,
                })
            }
        }
    } catch (e) {
        console.log(e)
    } finally {
        flushes.updating = false
        invalidateCache()
    }
}

export const initBatching = () => {
    setInterval(createFlush, 10_000)
    setInterval(readFlush, 1000);
    setInterval(updateFlush, 1000)
}