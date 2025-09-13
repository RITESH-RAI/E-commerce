import express from "express";
import mongoose from "mongoose";
import userRouter from "./Routes/user.js";
import bodyparser from "express";
import productRouter from "./Routes/product.js";
import cartRouter from './Routes/cart.js'
import addressRouter from'./Routes/address.js'
import cors from 'cors';
import { Payment } from "./Models/Payment.js";

const app = express();

app.use(bodyparser.json());
//home testing route

app.use(cors({
origin: true,
methods:["GET,POST","PUT","DELETE"],
credentials:true
}))


app.get("/", (req, res) => res.json({ message: "this is home route" }));

//user router

app.use("/api/user", userRouter);

//productrouter

app.use("/api/product", productRouter);


///cart router

app.use('/api/cart',cartRouter)

//adddress router
app.use('/api/address',addressRouter)

//payment router

app.usr('/api/payment',paymentRouter)


mongoose
  .connect(
    "mongodb+srv://raisp789_db_user:xpthr0Q6b9hAgk8b@cluster0.aimei9t.mongodb.net/",
    {
      dbName: "Mernecommerce",
    }
  )
  .then(() => console.log("Momngodb connected succesfully"))
  .catch((err) => console.log(err));

const port = 1000;

app.listen(port, () => `server is running on port${port}`);
