import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Project } from '../models/Project.model';

export const getAllProjects = async (req: Request, res: Response): Promise<void> => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ success: false, message: 'Project storage is temporarily unavailable.' });
    return;
  }

  try {
    const { category, featured } = req.query;
    const filter: Record<string, unknown> = {};
    
    if (category && category !== 'all') filter.category = category;
    if (featured === 'true') filter.featured = true;

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch projects' });
  }
};

export const getProjectBySlug = async (req: Request, res: Response): Promise<void> => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ success: false, message: 'Project storage is temporarily unavailable.' });
    return;
  }

  try {
    const project = await Project.findOne({ slug: req.params.slug });
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }
    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch project' });
  }
};

function isDuplicateKeyError(error: unknown): boolean {
  return Boolean(error && typeof error === 'object' && 'code' in error && error.code === 11000);
}

function projectPayload(body: Request['body']) {
  return {
    slug: body.slug,
    name: body.name,
    category: body.category,
    shortDescription: body.shortDescription,
    description: body.description,
    challenge: body.challenge,
    solution: body.solution,
    technologies: body.technologies,
    disciplines: body.disciplines,
    showcaseDisciplines: body.showcaseDisciplines ?? [],
    image: body.image,
    images: body.images?.length ? body.images : [body.image],
    projectUrl: body.projectUrl || undefined,
    featured: body.featured,
    order: body.order,
  };
}

export const createProject = async (req: Request, res: Response): Promise<void> => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ success: false, message: 'Project storage is temporarily unavailable.' });
    return;
  }

  try {
    const project = await Project.create(projectPayload(req.body));
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      res.status(409).json({ success: false, message: 'A project with this URL slug already exists.' });
      return;
    }
    console.error('Failed to create project:', error);
    res.status(500).json({ success: false, message: 'Failed to save project.' });
  }
};

export const updateProject = async (req: Request, res: Response): Promise<void> => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ success: false, message: 'Project storage is temporarily unavailable.' });
    return;
  }

  try {
    const project = await Project.findOneAndUpdate(
      { slug: req.params.slug },
      projectPayload(req.body),
      { new: true, runValidators: true },
    );
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found.' });
      return;
    }
    res.json({ success: true, data: project });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      res.status(409).json({ success: false, message: 'A project with this URL slug already exists.' });
      return;
    }
    console.error('Failed to update project:', error);
    res.status(500).json({ success: false, message: 'Failed to update project.' });
  }
};

export const deleteProject = async (req: Request, res: Response): Promise<void> => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ success: false, message: 'Project storage is temporarily unavailable.' });
    return;
  }

  try {
    const project = await Project.findOneAndDelete({ slug: req.params.slug });
    if (!project) {
      res.status(404).json({ success: false, message: 'Project not found.' });
      return;
    }
    res.json({ success: true, message: 'Project deleted.' });
  } catch (error) {
    console.error('Failed to delete project:', error);
    res.status(500).json({ success: false, message: 'Failed to delete project.' });
  }
};
