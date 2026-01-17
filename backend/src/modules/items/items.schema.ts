import z from "zod";

export const getItemsScheme = z.object({
    offset: z.coerce.number().int().gte(0),
    limit: z.coerce.number().int().min(20),
    search: z.string().optional()
})

const ItemSchema = z.object({
  id: z.int(),
  color: z.string(),
})

export const selectItemScheme = z.object({
    item: ItemSchema
})

export const reorderScheme=z.object({
    order:z.number().array()
})