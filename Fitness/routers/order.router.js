

import { Router } from "express";
import Order, { validOrder } from "../models/order.model.js";
import { validateJoiSchema } from "../middlewares/validate.middleware.js";

const order = Router();
//הוספת הזמנה
order.post(
  "/NewOrder",
  validateJoiSchema(validOrder.NewOrder),
  async (req, res, next) => {
    try {
      const orderNew = new Order(req.body);
      await orderNew.save();
      res.status(201).json(orderNew);
      res.send("ההזמנה בוצעה בהצלחה");
    } catch (error) {
      next({ msg: error.message, status: 400, type: 'validation' });
    }
  }
);

//מחיקת הזמנה
order.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleteorder = await Order.findByIdAndDelete(id)
    if (!deleteorder) {
      return next({ msg: "מספר הזמנה שהוזן לא חוקי", status: 404, type: 'not found' });
    }
    res.status(200).json({message:"ההזמנה נמחקה בהצלחה!"}).end()
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});

//הצגת הזמנות
order.get("/getorders", async (req, res) => {
  try {
      const allOrders= await Order.find()
      res.status(200).json(allOrders);
      }
   catch (error) {
    res.status(500).json({message:error.message});
  }
});


export default order;
