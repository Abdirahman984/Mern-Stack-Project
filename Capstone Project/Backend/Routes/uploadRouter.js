import express from 'express'
import { uploadFile } from '../Controllers/uplaodController.js';
import { protect } from '../MiddleWare/authorizeMiddle.js';
import { upload} from '../MiddleWare/upload.js';


const router = express.Router();

router.post('/', protect, upload.single('file'), uploadFile)

export default router