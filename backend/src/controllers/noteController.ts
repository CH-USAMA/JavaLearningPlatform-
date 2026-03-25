import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const createNote = async (req: any, res: Response): Promise<void> => {
  const { title, content, topic } = req.body;
  const userId = req.user.id;
  try {
    const note = await prisma.note.create({
      data: { title, content, topic, userId }
    });
    res.status(201).json(note);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getNotes = async (req: any, res: Response): Promise<void> => {
  const userId = req.user.id;
  try {
    const notes = await prisma.note.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
    res.json(notes);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
