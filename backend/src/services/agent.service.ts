// backend/src/services/agent.service.ts
import agentTrainingQueue from '../jobs/queue.js';
// import { PrismaClient } from '@prisma/client'; // Assuming Prisma is set up
// const prisma = new PrismaClient();

class AgentService {
  async createAgent(
    name: string,
    url: string,
    files: Express.Multer.File[]
  ) {
    try {
      // Step 1: Create the agent in the database (mocked)
      console.log(`Creating agent '${name}' in the database.`);
      const newAgent = {
        id: Math.floor(Math.random() * 1000), // Mocked ID
        name,
        url,
        createdAt: new Date(),
        // ... other agent fields
      };
      // const newAgent = await prisma.agent.create({
      //   data: { name, url /* ... other fields */ },
      // });

      // Step 2: Create document records for uploaded files (mocked)
      const documents = files.map((file) => ({
        id: Math.floor(Math.random() * 1000), // Mocked ID
        agentId: newAgent.id,
        fileName: file.originalname,
        filePath: file.path,
        // ... other document fields
      }));
      // await prisma.document.createMany({
      //   data: files.map((file) => ({
      //     agentId: newAgent.id,
      //     fileName: file.originalname,
      //     filePath: file.path,
      //   })),
      // });
      console.log(`Associated ${documents.length} documents with agent ${newAgent.id}.`);

      // Step 3: Enqueue the training job
      await agentTrainingQueue.add({
        agentId: newAgent.id,
      });
      console.log(`Enqueued training job for agent ${newAgent.id}.`);

      return { ...newAgent, documents };
    } catch (error) {
      console.error('Error creating agent:', error);
      throw new Error('Failed to create agent.');
    }
  }
}

export default new AgentService();
