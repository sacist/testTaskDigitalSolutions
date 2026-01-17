import { Prisma } from "../prisma/generated/prisma/client";

type CreateAction = {
    type: 'create',
    data: Prisma.itemCreateInput
}

type UpdateAction = {
    type: 'update'
    where: Prisma.itemWhereUniqueInput
    data: Prisma.itemUpdateInput
}

type UpdateManyAction = {
    type: 'updateMany'
    where: Prisma.itemWhereInput
    data: Prisma.itemUpdateManyMutationInput
}

type ReadAction = {
    type: 'read'
    args: Prisma.itemFindManyArgs
}

type CreateManyAction = {
    type: 'createMany'
    data: Prisma.itemCreateManyInput[]
}

type Action = CreateAction | UpdateAction | ReadAction | CreateManyAction | UpdateManyAction


export type BatchingMap = {
    create: Extract<Action, { type: 'create' | 'createMany' }>[]
    read: Extract<Action, { type: 'read' }>[]
    update: Extract<Action, { type: 'update' | 'updateMany' }>[]
}