const express = require('express')
const path = require('path')
const app = express()
const cookieParser = require('cookie-parser')
const expressSession = require('express-session')
const flash = require('connect-flash')

const ownersRouter = require('./routes/ownersRouter')
const productsRouter = require('./routes/productsRouter')
const usersRouter = require('./routes/usersRouter')
const indexRouter = require('./routes/indexRouter')

require('dotenv').config();
const db = require('./config/mongooseConnect')

app.use(express.json())
app.use(cookieParser())
app.use(
    expressSession({
        resave: false,
        saveUninitialized: false,
        secret: process.env.EXPRESS_SESSION_SECRET
    })
)
app.use(flash())
app.use((req, res, next) => {
    res.locals.error = req.flash("error");
    res.locals.success = req.flash("success");
    next();
});
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))
app.set("view engine" , "ejs")

app.use("/", indexRouter)
app.use("/owners", ownersRouter)
app.use("/products", productsRouter)
app.use("/users", usersRouter)


app.listen(3000)