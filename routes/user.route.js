import express from 'express'
const router = express.Router()
import {body} from 'express-validator'
import {
    regestor,
    reglogic,
    login,
    loginlogic
} from '../controllers/user.control.js'

router.get('/',regestor)

router.post('/regestor',

//Express-validator :  validation checking .....
     [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Please enter a valid email"),

    body("password")
      .trim()
      .isLength({ min: 6 })
      .withMessage("Password should be at least 6 characters long"),

    body("name")
      .trim()
      .isLength({ min: 3 })
      .withMessage("Username should be at least 3 characters long")
  ],

    reglogic)


  router.get("/login",login)

  router.post ("/login",

    // validating data
    
    [body("password")
      .trim()
      .isLength({ min: 6 })
      .withMessage("Password should be at least 6 characters long"),

     body("name")
      .trim()
      .isLength({ min: 3 })
      .withMessage("Username should be at least 3 characters long")
  ],


  loginlogic)

export default router