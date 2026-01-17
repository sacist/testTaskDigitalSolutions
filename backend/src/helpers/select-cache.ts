import { item } from "../prisma/generated/prisma/client"

export const selectedItems: item[] = []

export const reorderSelected = (order: number[]) => {
  const map = new Map<number, item>(
    selectedItems.map(i => [i.id, i])
  )

  if (!order.every(id => map.has(id))) {
    throw new Error("order содержит недопустимые элементы")
  }

  selectedItems.length = 0

  for (const id of order) {
    selectedItems.push(map.get(id)!)
  }
}