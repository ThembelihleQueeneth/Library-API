import express, { Request, Response, Router } from 'express';
import { authors, Author, getNextAuthorId } from '../models/Author';

const router: Router = express.Router();

// GET /authors - List all authors
router.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: authors,
    count: authors.length
  });
});

// GET /authors/:id - Get author by ID
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const author = authors.find(a => a.id === id);
  
  if (!author) {
    return res.status(404).json({
      success: false,
      message: 'Author not found'
    });
  }
  
  res.json({
    success: true,
    data: author
  });
});

// POST /authors - Create new author
router.post('/', (req: Request, res: Response) => {
  const { name, bio, birthDate } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      message: 'Author name is required'
    });
  }
  
  const newAuthor: Author = {
    id: getNextAuthorId(),
    name,
    bio,
    birthDate: birthDate ? new Date(birthDate) : undefined,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  authors.push(newAuthor);
  
  res.status(201).json({
    success: true,
    data: newAuthor
  });
});

// PUT /authors/:id - Update author
router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const authorIndex = authors.findIndex(a => a.id === id);
  
  if (authorIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Author not found'
    });
  }
  
  const { name, bio, birthDate } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      message: 'Author name is required'
    });
  }
  
  authors[authorIndex] = {
    ...authors[authorIndex],
    name,
    bio,
    birthDate: birthDate ? new Date(birthDate) : authors[authorIndex].birthDate,
    updatedAt: new Date()
  };
  
  res.json({
    success: true,
    data: authors[authorIndex]
  });
});

// DELETE /authors/:id - Delete author
router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const authorIndex = authors.findIndex(a => a.id === id);
  
  if (authorIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Author not found'
    });
  }
  
  authors.splice(authorIndex, 1);
  
  res.json({
    success: true,
    message: 'Author deleted successfully'
  });
});

export default router;