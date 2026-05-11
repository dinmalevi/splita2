require('dotenv').config();
require('./config/database');
require('./models/user');
const swaggerUi = require('swagger-ui-express')
const express = require('express');
const app = express();
const port =  2964;
const {passport} = require('./middlewares/passport');
const swagger = require('./utils/documentation')
const userRoutes = require('./routes/userRoutes');

const groupRouter = require('./routes/groupRouter')
const paymentRouter =require('./routes/paymentRouter')
app.use(express.json())

const express_session = require('express-session');

app.use('/apisDocs',swaggerUi.serve, swaggerUi.setup(swagger))



app.use(groupRouter)

app.use(express_session({
    secret: 'Oshio-Ella',
    resave: true,
    saveUninitialized: true
}))

app.use(passport.initialize())
app.use(passport.session())

app.use('/api/v1',userRoutes)
app.use(paymentRouter)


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