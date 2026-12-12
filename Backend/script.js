import express from 'express'
const app = express();
import path from 'path';
import { fileURLToPath } from 'url';
import userRoutes from './routes/userRoutes.js'
import authRoutes from './routes/authRouter.js'
import adminRoutes from './routes/adminRouter.js'
import uploadRoutes from './routes/uploadRouter.js'
import taskRoutes from './routes/taskRouter.js'
import dotenv from 'dotenv'
import helmet from 'helmet';
dotenv.config();

import cors from 'cors'
import morgan from 'morgan'
import mongoose from 'mongoose'
import { logger } from './MiddleWare/logger.js';
import { notfound } from './MiddleWare/notfound.js';
import { errorHandler } from './MiddleWare/errorHandler.js';
import swaggerUi from 'swagger-ui-express'
import { swaggerSpec } from './utills/swagger.js';
import { limiter } from './MiddleWare/rate-limit.js';

app.use(cors({
    origin: ['http://localhost:5173']
}))

app.use(express.json())
app.use(helmet())


app.use(logger)
app.use(limiter)

app.get('/api/healthy', (req, res) => {
    res.send("server is running perfect 😪")
})



app.use('/Api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// production 
if (process.env.NODE_ENV === 'production') {
    const __dirname = path.dirname(fileURLToPath(import.meta.url))
    app.use(express.static(path.join(__dirname, '../Frontend/dist')))

    // server the frontend 
    app.get(/.*/, (req, res) => {
        res.sendFile(path.join(__dirname, '..', 'Frontend', 'dist', 'index.html'))
    })

}



app.use('/Api/users', userRoutes)
app.use('/Api/auth', authRoutes)
app.use('/Api/admin', adminRoutes)
app.use('/Api/upload', uploadRoutes)
app.use('/Api/tasks', taskRoutes)

app.use(morgan('combined'))


if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}


app.use(notfound)
app.use(errorHandler)



mongoose.connect(process.env.NODE_ENV === 'development' ?
    process.env.MONGO_URI_DEV : process.env.MONGODB_URL_PRO)
    .then(() => console.log("✅ MONGOSE IS CONNECTED SUCCESSFULLY"))
    .catch((error) => console.log("❌ ERROR OCCURED MONGOOSE IS NOT CONNECTED", error))



app.listen(3000, () => {
    console.log('✅server is running at http//:localhost:3000')
})