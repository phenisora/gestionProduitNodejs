import express from "express";
import  swaggerUi from 'swagger-ui-express'
import productRoute from "./routes/productRoute.js"
import swaggerSpec from "./swagger.js";
const app = express();

import { addProduct, getProduct } from "./controllers/productCtrl.js";

app.use(express.json());
 

app.use ('/api-docs ' , swaggerUi.serve , swaggerUi.setup(swaggerSpec));

app.get('/', (req, res, err)=>{ // le ('/') c'est pour que a chaque fois que l'utilisateur entre au niveau de l'app qu'il voit quelque chose
    if(err){
        console.error(err);
        return res.status(500).json('internal server error');
    }
    res.status(403).json("Acces refuse");
});

app.use('/api/product', productRoute);

export default app;
