import { Prisma } from "../prisma/generated/prisma/client"

export type ReadParams = {
  search?: Prisma.itemWhereInput
  offset: number
  limit: number
}

export type ReadEntry<T> = {
  params: ReadParams
  resolvers: ((data: T) => void)[]
  rejecters: ((err: unknown) => void)[]
}