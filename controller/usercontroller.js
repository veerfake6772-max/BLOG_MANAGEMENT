const bcryptjs = require('bcryptjs');
const userModel = require("../model/usermodel");
const blogModel = require('../model/blogmodel');

const regForm = async (req,res) => {
    res.render("register")
}
const register = async (req,res) => {
    try {
        const {uname,email,password} = req.body
        const hashPassword = await bcryptjs.hash(password,10) 
        await userModel.create({uname,email,password:hashPassword})
        res.redirect("/loginForm")
    } catch (error) {
        console.log(error);
        
    }
}
const loginForm = async (req,res) => {
    res.render("login")
}

const login = async (req,res) => {
    try {
        const {uname,password} = req.body
        const user = await userModel.findOne({uname})
        if (user && await bcryptjs.compare(password,user.password)) {
            req.session.uname = req.body.uname
            res.redirect("/dashboard")
        }else{
            res.redirect("/loginForm")
        }
    } catch (error) {
        console.log(error);
        
    }
}

const dashboard = async (req,res) => {
    try {
        if (req.session.uname) {
            const blog = await blogModel.find()
            res.render("dashboard",{uname:req.session.uname,blog})
        } else {
            res.redirect("/login")
        }
    } catch (error) {
        console.log(error);
        
    }
}
const logout = async (req,res) => {
    req.session.destroy(()=>{
        res.redirect("/loginForm")
    })
}
module.exports = {regForm,register,loginForm,login,dashboard,logout}