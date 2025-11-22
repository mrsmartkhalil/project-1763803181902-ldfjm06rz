import fs from 'fs/promises';
import path from 'path';
import { SiteContent } from './types';

const contentPath = path.join(process.cwd(), 'data', 'content.json');

export async function getContent(): Promise<SiteContent> {
  try {
    const data = await fs.readFile(contentPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading content:', error);
    throw new Error('Failed to load content');
  }
}

export async function updateContent(content: Partial<SiteContent>): Promise<void> {
  try {
    const currentContent = await getContent();
    const updatedContent = { ...currentContent, ...content };
    await fs.writeFile(contentPath, JSON.stringify(updatedContent, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error updating content:', error);
    throw new Error('Failed to update content');
  }
}
