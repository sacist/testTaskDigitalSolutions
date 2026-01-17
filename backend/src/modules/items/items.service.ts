import { queueRead } from "../../helpers/queue-read-batch"
import { item } from "../../prisma/generated/prisma/client"
import { selectedItems,reorderSelected } from "../../helpers/select-cache"

class ItemsService{
    async getItems(limit:number,offset:number):Promise<item[]>{
        const items=await queueRead({
            limit,
            offset
        })
        return items
    }
    selectItem(item:item){
        if (selectedItems.some(i => i.id === item.id)) return
        selectedItems.push(item)
    }
    getSelectedItems(limit:number,offset:number):item[]{
        const items=selectedItems
        return items.slice(offset,offset+limit)
    }
    reorder(order:number[]){
        reorderSelected(order)
    }
}

export const itemsService=new ItemsService()