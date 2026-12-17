import express from 'express'
const app = express();
import cors from 'cors';
import dotenv from 'dotenv'
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './Utills/swagger.js';

import mongoose from 'mongoose';
import helmet from 'helmet';

import { limiter } from './MiddleWare/rateLimit.js';

import path from 'path';
import { fileURLToPath } from 'url';

import authRouter from './Routes/autheRouter.js'
import transactionRouter from './Routes/transactionRouter.js'
import uploadRouter from './Routes/uploadRouter.js'

import { errorHandler } from './MiddleWare/errorHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

app.set('trust proxy', 1)
app.use(helmet());
app.use(limiter);
app.use(express.json());

app.use(cors({
    origin: process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : true,
    credentials: true
}));

app.use('/auth', authRouter)
app.use('/transactions', transactionRouter)
app.use('/upload', uploadRouter)

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Serve the built frontend
app.use(express.static(path.join(__dirname, '../Frontend/dist')))

app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, '../Frontend/dist/index.html'))
})

app.use(errorHandler)

mongoose.connect(process.env.NODE_ENV == 'development' ? process.env.MONGODB_URL_INCOME_DEV : process.env.MONGODB_URL_INCOME_PRO)
    .then(() => console.log("✅ mongodb is connected successfully"))
    .catch((err) => console.log("❌ mongoDb is not connected", err))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`✅ server is running on port ${PORT}`)
})
