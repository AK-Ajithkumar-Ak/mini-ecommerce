import express from 'express'
import dotenv from 'dotenv'
import path from 'path'
import fs,{} from 'fs';
import cors from 'cors'
import database from './config/database.js'
dotenv.config({path: path.join(path.resolve(), "config", "config.env")})
// console.log(" resolve: "+ path.resolve());
// console.log("path : ", path.join(path.resolve(), "config", "config.env"));

import products from './routes/product.js';
import orders from './routes/order.js';

const app= express()
app.use(express.json({limit: "5MB"}))
app.use(express.urlencoded({extended:true}))
app.use(cors({origin:"*"}))
app.use('/api/v1',products);
app.use('/api/v1',orders);


if (process.env.NODE_ENV == 'production') {
    app.use(express.static(path.join(path.resolve(), '..', 'frontend',  'dist')));
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(path.resolve(), '..', 'frontend', 'dist', 'index.html'))
    });
}


app.listen(process.env.PORT, () => {
    console.log(`Server listening to Port ${process.env.PORT} in ${process.env.NODE_ENV}`)
    database()
});

