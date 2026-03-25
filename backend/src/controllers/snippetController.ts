import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import fs from 'fs';
import path from 'path';
import util from 'util';
import { exec } from 'child_process';

const execAsync = util.promisify(exec);

export const createSnippet = async (req: any, res: Response): Promise<void> => {
  const { title, code } = req.body;
  const userId = req.user.id;
  try {
    const snippet = await prisma.snippet.create({
      data: { title, code, language: 'java', userId }
    });
    res.status(201).json(snippet);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getSnippets = async (req: any, res: Response): Promise<void> => {
  const userId = req.user.id;
  try {
    const snippets = await prisma.snippet.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
    res.json(snippets);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const executeJavaCode = async (req: any, res: Response): Promise<void> => {
  const { code } = req.body;
  try {
    const tempDir = path.join(process.cwd(), 'temp_java');
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);
    
    // Find the class name dynamically
    const match = code.match(/public\s+class\s+([a-zA-Z0-9_]+)/);
    const className = match ? match[1] : 'Main';
    const filePath = path.join(tempDir, `${className}.java`);
    
    fs.writeFileSync(filePath, code);

    // Compile
    try {
      await execAsync(`javac "${filePath}"`);
    } catch (compileErr: any) {
      res.json({ stderr: "Compilation Error:\n" + compileErr.stderr });
      return;
    }

    // Execute with a 10s timeout
    try {
      const { stdout, stderr } = await execAsync(`java -cp "${tempDir}" ${className}`, { timeout: 10000 });
      res.json({ output: stdout, stderr: stderr });
    } catch (runErr: any) {
      res.json({ stderr: "Runtime Error:\n" + (runErr.stderr || runErr.message) });
    }
  } catch (error: any) {
    res.status(500).json({ message: "System Error executing code: " + error.message });
  }
};
