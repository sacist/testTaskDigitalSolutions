import { Request, Response } from "express";
import { ZodError } from "zod";
import { itemsService } from "./items.service";
import { getItemsScheme, selectItemScheme,reorderScheme } from "./items.schema";

class ItemsController {
    async getItems(req: Request, res: Response) {
        try {
            const { limit, offset, search } = getItemsScheme.parse(req.query)
            const items = await itemsService.getItems(limit, offset)
            return res.json({ items })
        } catch (e) {
            console.log(e);
            if (e instanceof ZodError) {
                return res.status(400).json({ message: "validation error", problems: e })
            }
            return res.status(500).json({ message: "internal server error" })
        }
    }
    async selectItem(req: Request, res: Response) {
        try {
            const { item } = selectItemScheme.parse(req.body)
            itemsService.selectItem(item)
            return res.json({message:'ok'})
        } catch (e) {
            if (e instanceof ZodError) {
                return res.status(400).json({ message: "validation error", problems: e })
            }
            return res.status(500).json({ message: "internal server error" })
        }
    }
    async getSelectedItems(req: Request, res: Response) {
        try {
            const { limit, offset, search } = getItemsScheme.parse(req.query)
            const items = itemsService.getSelectedItems(limit, offset)
            return res.json({ items })
        } catch (e) {
            if (e instanceof ZodError) {
                return res.status(400).json({ message: "validation error", problems: e })
            }
            return res.status(500).json({ message: "internal server error" })
        }
    }
    async reorder(req:Request,res:Response){
        try {
            const {order}=reorderScheme.parse(req.body)
            itemsService.reorder(order)
            return res.json({message:'ok'})
        } catch (e) {
            console.log(e);
            
            if (e instanceof ZodError) {
                return res.status(400).json({ message: "validation error", problems: e })
            }
            return res.status(500).json({ message: "internal server error" })
        }
    }
}

export const itemsController = new ItemsController()