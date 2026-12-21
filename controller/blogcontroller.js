const blogModel = require("../model/blogmodel")

const addForm = async (req,res) => {
    res.render("add")
}

const addBlog = async (req,res) => {
    try {
        const {title,image,desc} = req.body
        await blogModel.create({title,image,desc})
        res.redirect("/dashboard")
    } catch (error) {
        console.log(error);
        
    }
}
const editForm = async (req,res) => {
    try {
        const result = await blogModel.findById(req.params.id)
        res.render("edit",{result})
    } catch (error) {
        res.redirect("/dashboard")
    }
}
const editBlog = async (req,res) => {
    try {
        await blogModel.findByIdAndUpdate(req.params.id,req.body)
        res.redirect("/dashboard")
    } catch (error) {
        console.log(error);
        
    }
}
const deleteBlog = async (req,res) => {
    try {
        await blogModel.findByIdAndDelete(req.params.id)
    res.redirect("/dashboard")
    } catch (error) {
        console.log(error);
        
    }
}
module.exports = {addForm,addBlog,editForm,editBlog,deleteBlog}