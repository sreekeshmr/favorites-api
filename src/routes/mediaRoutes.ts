import { Router } from "express";
import { mediaController } from "../controllers/mediaController";
import { validateMedia, validatePagination } from "../middleware/validation";

const router = Router();

// Create new media entry
router.post("/", validateMedia, mediaController.create);

// List all media entries with pagination
router.get("/", validatePagination, mediaController.list);

// Search media by title
router.get("/search", mediaController.search);

// Get single media entry
router.get("/:id", mediaController.getById);

// Update media entry
router.put("/:id", validateMedia, mediaController.update);

// Delete media entry
router.delete("/:id", mediaController.delete);

export default router;