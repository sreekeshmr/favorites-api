import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Media, MediaType } from "../entities/Media";
import { ILike } from "typeorm";

const mediaRepository = AppDataSource.getRepository(Media);

export const mediaController = {
  async create(req: Request, res: Response) {
    try {
      const media = mediaRepository.create(req.body);
      const result = await mediaRepository.save(media);
      res.status(201).json({
        message: "Media entry created successfully",
        data: result
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to create media entry",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  },

  async list(req: Request, res: Response) {
    try {
      // Get pagination from res.locals (Option 1)
      const page = res.locals.pagination?.page || 1;
      const limit = res.locals.pagination?.limit || 10;
      const skip = (page - 1) * limit;

      const [media, total] = await mediaRepository.findAndCount({
        skip,
        take: limit,
        order: { createdAt: "DESC" }
      });

      res.json({
        data: media,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to fetch media entries",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }

      const media = await mediaRepository.findOne({ where: { id } });

      if (!media) {
        return res.status(404).json({ error: "Media entry not found" });
      }

      res.json({ data: media });
    } catch (error) {
      res.status(500).json({
        error: "Failed to fetch media entry",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }

      const media = await mediaRepository.findOne({ where: { id } });

      if (!media) {
        return res.status(404).json({ error: "Media entry not found" });
      }

      mediaRepository.merge(media, req.body);
      const result = await mediaRepository.save(media);

      res.json({
        message: "Media entry updated successfully",
        data: result
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to update media entry",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }

      const media = await mediaRepository.findOne({ where: { id } });

      if (!media) {
        return res.status(404).json({ error: "Media entry not found" });
      }

      await mediaRepository.remove(media);

      res.json({ message: "Media entry deleted successfully" });
    } catch (error) {
      res.status(500).json({
        error: "Failed to delete media entry",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  },

  async search(req: Request, res: Response) {
    try {
      const { q, page = "1", limit = "10" } = req.query;
      
      if (!q || typeof q !== "string") {
        return res.status(400).json({ error: "Search query is required" });
      }

      const pageNum = parseInt(page as string) || 1;
      const limitNum = parseInt(limit as string) || 10;
      const skip = (pageNum - 1) * limitNum;

      const [media, total] = await mediaRepository.findAndCount({
        where: { title: ILike(`%${q}%`) },
        skip,
        take: limitNum,
        order: { createdAt: "DESC" }
      });

      res.json({
        data: media,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum)
        }
      });
    } catch (error) {
      res.status(500).json({
        error: "Search failed",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  }
};