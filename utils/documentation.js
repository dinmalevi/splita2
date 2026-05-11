const swagger =require('swagger-jsdoc');
// const { options } = require('../routes/userRoutes');

const options ={
    definition:{
        openapi: '3.0.0',
        info: {
            title:'creating a doc fpr splita App',
            description: 'Backend doc for Splita App'
        },
        servers: [
            {
                url:'http://localhost:2964',
                desscription: 'Backend doc forSplita App',
                version: '1.0'
            }
        ],
    },
    // apis: [
    //     './docs/user.yaml'

    // ],
    components:{
        securitySchemes:{
            bearerAuth:{
                   type:"http",
                   scheme: "bearer",
                   bearerFormat: "jwt"
            }
        }
    },
    apis:[
        "./docs/user.yaml","./docs/payment.yaml"
        ],
     }  
module.exports = swagger(options)
