require('dotenv').config();
require('./config/database');
require('./models/user');
const express = require('express');
const app = express();
const port =  2964;
const {passport} = require('./middlewares/passport');
const userRoutes = require('./routes/userRoutes');

const groupRouter = require('./routes/groupRouter')
app.use(express.json())

const express_session = require('express-session');



app.use(groupRouter)

app.use(express_session({
    secret: 'Oshio-Ella',
    resave: true,
    saveUninitialized: true
}))

app.use(passport.initialize())
app.use(passport.session())

app.use(userRoutes)


app.use('/', (req, res) => {
    res.send('Hello world')
})

app.use((err, req, res, next) => {
    // console.log(err)
    if (err) {
        console.log(err)
        res.status(500).json({
            message: err.meassage
        })
    }
    next()
})
app.listen(port, () => {
    console.log(`port:${port}`)
})