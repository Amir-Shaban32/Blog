import { Router } from "express";
import {Post} from '../models/Post.js';
import { isActiveRoute } from '../helpers/routeHelpers.js';
const router = Router();


//get home
router.get('/' , async (req,res)=>{
    try {
        const data = {
            title:"Amir's Blog",
            description:"My Blog created with Node.js"
        };

        const page = req.query.page || 1;
        const blogsPerPage = 10;

        const blogs = await Post.find().sort({createdAt:1})
            .skip((page-1)*blogsPerPage)
            .limit(blogsPerPage)
            .exec();
         
        const cnt = await Post.countDocuments({});
        const nextPage = parseInt(page)+1;
        const hasNextPage = nextPage <= Math.ceil(cnt/blogsPerPage) ? nextPage:null;
        const prevPage = page> 1 ? parseInt(page)-1 : null;

        res.render('index',{data , blogs, current:page,nextPage:hasNextPage,prevPage,currentRoute:'/', isActiveRoute});
    } catch (error) {
        console.log(error);
    }
});


//get post
router.get('/post/:id',async(req,res)=>{
    try{    
        const user_id = req.params.id;
        const user = await Post.findById(user_id);
        if(!user) {
            return res.status(404).send('Post not found');
        }
        const locals = {
            title:user.title,
            description:"Simple Blog"
        };

        res.render('post',{locals,blog:user,currentRoute:`/post/:${user_id}` , isActiveRoute});
    }catch(error){
        console.log(error);
    }
});

//post search
router.post('/search',async(req,res)=>{
    try{
        const locals = {
            title:"Search",
            description:"Simple Blog"
        };

        const searchTerm = req.body.searchTerm;
        const searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-9 ]/g, "");
        const data = await Post.find({
            $or:[
                {title:{$regex: new RegExp(searchNoSpecialChar,'i')}},
                {body:{$regex:new RegExp(searchNoSpecialChar,'i')}}
            ]
        });
        res.render('search',{locals,data,currentRoute:`/search`,isActiveRoute});

    }catch(error){
        console.log(error);
    }

});

router.get('/contact',async (req,res)=>{

    try{
        res.render('contact',{currentRoute:'/contact'});
    }catch(error){
        console.log(error);
    }
});
export default router;


// Uncomment the following code to add sample blogs to the database
// router.get('/add-blogs',async (req,res)=>{

//     try{
//         const blogs = [
//             { title: "Getting Started with Node.js", body: "Learn the basics of Node.js and how to build scalable server-side applications." },
//             { title: "Understanding MongoDB", body: "A beginner's guide to MongoDB, a popular NoSQL database." },
//             { title: "RESTful APIs Explained", body: "What are RESTful APIs and how do you design them?" },
//             { title: "Express.js Routing", body: "How to handle routes and middleware in Express.js." },
//             { title: "Async/Await in JavaScript", body: "Master asynchronous programming with async/await." },
//             { title: "Deploying Node Apps", body: "Best practices for deploying Node.js applications." },
//             { title: "CRUD Operations with Mongoose", body: "Create, Read, Update, and Delete data using Mongoose." },
//             { title: "Authentication in Node.js", body: "Implement user authentication in your Node.js apps." },
//             { title: "Error Handling in Express", body: "Gracefully handle errors in your Express applications." },
//             { title: "Building a Blog API", body: "Step-by-step guide to building a blog API with Node and MongoDB." },
//             { title: "Frontend vs Backend", body: "Understand the difference between frontend and backend development." },
//             { title: "JavaScript ES6 Features", body: "Explore new features introduced in ES6." },
//             { title: "Using EJS Templates", body: "Render dynamic HTML using EJS templates." },
//             { title: "Environment Variables with dotenv", body: "Manage secrets and configs with dotenv." },
//             { title: "Pagination in MongoDB", body: "Implement pagination for large datasets." },
//             { title: "Securing Your API", body: "Tips for securing your Node.js API." },
//             { title: "File Uploads in Express", body: "Handle file uploads with Multer." },
//             { title: "Testing Node.js Apps", body: "Write tests for your Node.js applications." },
//             { title: "Websockets with Socket.io", body: "Real-time communication using Socket.io." },
//             { title: "Building a Contact Form", body: "Create a contact form with Node and Express." },
//             { title: "Using Postman for API Testing", body: "Test your APIs with Postman." },
//             { title: "Deploying to Heroku", body: "How to deploy your Node.js app to Heroku." },
//             { title: "Logging in Node.js", body: "Implement logging for debugging and monitoring." },
//             { title: "Working with JSON", body: "Parse and manipulate JSON data in JavaScript." },
//             { title: "Version Control with Git", body: "Track your code changes with Git." }
//         ];
//         await Post.insertMany(blogs);
//         res.send('Blogs added successfully');
//     }catch(error){
//         console.log(error); 
//         res.status(500).send('Error adding blogs');
//     }

// });

