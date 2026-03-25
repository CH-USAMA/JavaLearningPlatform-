import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const getModules = async (req: Request, res: Response): Promise<void> => {
  try {
    const modules = await prisma.knowledgeModule.findMany({ orderBy: { order: 'asc' } });
    res.json(modules);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
