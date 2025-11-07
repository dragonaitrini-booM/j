// backend/src/controllers/agent.controller.ts
import { Request, Response } from 'express';
import AgentService from '../services/agent.service';

class AgentController {
  async createAgent(req: Request, res: Response) {
    try {
      const { name, url } = req.body;
      const files = req.files as Express.Multer.File[];

      if (!name || !url || !files || files.length === 0) {
        return res.status(400).json({
          message:
            'Missing required fields: name, url, and at least one file.',
        });
      }

      const newAgent = await AgentService.createAgent(name, url, files);
      res.status(201).json({
        message: 'Agent creation process started.',
        agent: newAgent,
      });
    } catch (error) {
      console.error('Controller error:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}

export default new AgentController();
