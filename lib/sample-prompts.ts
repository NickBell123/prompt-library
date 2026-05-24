import { Prompt } from './types';

export const samplePrompts: Prompt[] = [
  {
    id: '1',
    title: 'Code Review Prompt',
    content: 'Review the following code for bugs, performance issues, and best practices:\n\n```{{code}}```',
    tags: ['coding', 'review'],
    category: 'Development',
    isFavorite: true,
    createdAt: '2025-05-01T10:00:00Z',
    updatedAt: '2025-05-01T10:00:00Z',
  },
  {
    id: '2',
    title: 'Marketing Email Generator',
    content: 'Write a compelling marketing email for {{product}} targeting {{audience}}. Include a strong call-to-action.',
    tags: ['marketing', 'email'],
    category: 'Marketing',
    isFavorite: false,
    createdAt: '2025-05-02T14:30:00Z',
    updatedAt: '2025-05-02T14:30:00Z',
  },
  {
    id: '3',
    title: 'Image Generation Prompt',
    content: 'Create a detailed prompt for generating an image of {{subject}} in {{style}} style.',
    tags: ['image', 'ai-art'],
    category: 'Creative',
    isFavorite: true,
    createdAt: '2025-05-03T09:15:00Z',
    updatedAt: '2025-05-03T09:15:00Z',
  },
];