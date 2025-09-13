import express from 'express'
import { login, profile, register, users } from '../controllers/user.js';
import { Authenticated } from '../Middlewares/Auth.js';
const router= express.Router();

//register user

router.post('/register',register) // => /api/user/register

//login user

router.post('/login',login)


//get all users

router.get('/all',users)

//getuser profile
router.get('/profile',profile)

  export default router