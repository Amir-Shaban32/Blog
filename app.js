import dotenv from 'dotenv';
import express from 'express'
import expressEjsLayouts from 'express-ejs-layouts';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import cookieParser from 'cookie-parser';
import methodOverride from 'method-override';
import mainRoute from './server/routes/main.js';
import adminRoute from './server/routes/admin.js';
import {connectDB} from './server/config/db.js';
import { isActiveRoute } from './server/helpers/routeHelpers.js';


dotenv.config();

connectDB();
const app = express();

app.use(express.static('FrontEnd'));
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'));

app.use(session({
    secret:'keyboard cat',
    resave:false,
    saveUninitialized:true,
    store:MongoStore.create({mongoUrl:process.env.dbURI})
}));


app.set('view engine','ejs');
app.set('layout','./layouts/main');
app.use(expressEjsLayouts);
app.locals.isActiveRoute = isActiveRoute;

app.use('/',mainRoute);
app.use('/',adminRoute);

app.use((req, res) => {
    res.status(404).render('error', {
        message: 'Page not found',
        currentRoute: req.path,
        isActiveRoute
    });
});

app.listen(process.env.PORT, () => console.log(`server is running on port ${process.env.PORT}`));

