// backend/src/routes/agent.routes.ts
import { Router } from 'express';
import multer from 'multer';
import AgentController from '../controllers/agent.controller';
import path from 'path';

const router = Router();

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage });

// Define the route for agent creation
router.post(
  '/agents',
  upload.array('files', 10), // 'files' is the field name, 10 is the max count
  AgentController.createAgent
);

export default router;
