import { Router } from "express";
import { itemsController } from "./items.controller";

const itemsRouter=Router()

itemsRouter.get('/',itemsController.getItems)

itemsRouter.post('/select',itemsController.selectItem)

itemsRouter.get('/selected',itemsController.getSelectedItems)

itemsRouter.post('/reorder',itemsController.reorder)

export default itemsRouter