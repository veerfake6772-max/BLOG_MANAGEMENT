const express = require('express');
const { regForm, register, loginForm, login, dashboard, logout } = require('../controller/usercontroller');

const userRouter = express.Router()

userRouter.get("/",regForm)
userRouter.post("/register",register)
userRouter.get("/loginForm",loginForm)
userRouter.post("/login",login)
userRouter.get("/dashboard",dashboard)
userRouter.get("/logout",logout)

module.exports = userRouter