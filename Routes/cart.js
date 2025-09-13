import express from 'express'
import { addToCart, clearcart, decreasecart, removeitem, userCart } from '../controllers/cart.js';
import { Authenticated } from '../Middlewares/Auth.js';
const router= express.Router()


//addto cart

router.post('/add',Authenticated,addToCart)


//get user cart

router.get('/user',Authenticated,userCart)

// remove product from cart
 router.delete('/remove/:productId',Authenticated,removeitem)

 //clear cart

 router.delete('/clear',Authenticated,clearcart)


 //DECREASE item qty
 router.post('/--qty',Authenticated,decreasecart)

 export default router;