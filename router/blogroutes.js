const express = require('express');
const { addForm, addBlog, editForm, editBlog, deleteBlog } = require('../controller/blogcontroller');

const blogRouter = express.Router()
blogRouter.get("/addForm",addForm)
blogRouter.post("/addBlog",addBlog)
blogRouter.get("/editForm/:id",editForm)
blogRouter.patch("/editBlog/:id",editBlog)
blogRouter.delete("/delete/:id",deleteBlog)


module.exports = blogRouter