import { Router } from "express";
import dotenv from 'dotenv';
import { Post } from '../models/Post.js';
import {User} from '../models/User.js';
import { isActiveRoute } from "../helpers/routeHelpers.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';
dotenv.config();
const router = Router();
const adminLayout = '../views/layouts/admin';
const SECRET_KEY  = process.env.SECRET_KEY;



const authentacion = (req,res,next)=>{

    const token = req.cookies?.token;

    if(!token)
        return res.status(401).json( { message: 'Unauthorized'} );

    try{
        const decode = jwt.verify(token,SECRET_KEY);
        req.userId = decode.userId;
        next();
    }catch(error){
        res.status(401).json( { message: 'Unauthorized'} );
    }
}
//Get admin page
router.get('/admin',async (req,res)=>{

    try {
        const locals = {
            title:"Admin page",
            description:"This page to admins only"
        };
        res.render('admin/index',{locals ,layout:adminLayout, currentRoute:'/admin' , isActiveRoute});
    } catch (error) {
        console.log(error);
    }
});


//post new admin
router.post('/register' , async (req,res)=>{
    try {
        const {username , password} = req.body;
        const hashedPassword = await bcrypt.hash(password,10);

        try {
            const user = await User.create({username:username,password:hashedPassword});
            res.status(201).send({messag:'User created successfully' , user});
        } catch (error) {
            if(error.code === 11000){
                return res.status(409).json({ message: 'User already exists'});
            }
            res.status(500).json({ message: 'Internal server error'});
        }
    } catch (error) {
        console.log(error);
    }
});

// Sing in admin
router.post('/admin', async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials: (username isn't correct)" });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ message: "Invalid credentials: (password isn't correct)" });
        }

        const token = jwt.sign({ userId: user._id }, SECRET_KEY);

        res.cookie("token", token, { httpOnly: true });

        return res.redirect("/dashboard");
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
});


router.get('/dashboard', authentacion,async (req,res)=>{

    try{
        const locals = {
            title:"admin dashboard page",
            description:"This page to show admins of This Blog"
        };
        const data = await Post.find();

        res.render('admin/dashboard',{locals, data , layout:adminLayout});
    }catch(error){
        console.log(error);
    }
});

router.get('/add-post' , authentacion,async (req,res)=>{

    try{
        const locals = {
            title:"add new post to Blogs",
            description:"This page to only adminst to add posts"
        };
        res.render('admin/add-post' , {locals , layout:adminLayout});
    }catch(error){
        console.log(error);
    }
});

router.post('/add-post' , authentacion , async (req,res)=>{
    try{
        const {title , body } = req.body;
        const blog = new Post({title,body});

        try{    
            await Post.create(blog);
            res.redirect('/dashboard');
        }catch(error){
            console.log(error);
        }
    }catch(error){
        console.log(error);
    }
});

router.get('/edit-post/:id' , authentacion , async (req,res)=>{

    try{
        const locals = {
            title:"Edit post page",
            description:"Page to show post u want to edit"
        };
        const post_id = req.params.id;
        const data = await Post.findById(post_id);
        res.render('admin/edit-post' , {locals , data , layout:adminLayout});
    }catch(error){
        console.log(error);
    }
});

//patch
router.patch('/edit-post/:id' , async (req,res)=>{
    try {
        const data = req.body;
        const postId = req.params.id;
        const updatedPost = await Post.findByIdAndUpdate(postId , {$set:data});

        if(!updatedPost)
            return res.render('error');

        res.redirect(`/edit-post/${req.params.id}`);
    } catch (error) {
        console.log(error);
    }
});

//delete post
router.delete('/delete-post/:id' , authentacion , async (req,res)=>{

    try{
        const deleted_id = req.params.id;
        await Post.findByIdAndDelete(deleted_id);
        res.redirect('/dashboard');
    }catch(error){
        res.render('error');
        console.log(error);
    }
});

//logout
//delete token
router.get('/logout' , (req,res)=>{
    res.clearCookie('token');
    res.redirect('/');
})

export default router;


