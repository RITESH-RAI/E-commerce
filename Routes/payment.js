import express, { Router } from 'express'
import {checkout,verify} from '../controllers/payment.js'
const router= express.Router;


//checkot 

router .post('/checkout',checkout)


//verify  payment and save to db

router.post('/verify-payment',verify)

export default router