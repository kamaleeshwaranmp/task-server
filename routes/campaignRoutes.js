import express from "express";
import { createCampaign, getCampaigns, getActiveCampaign } from "../controllers/campaignController.js";

const router = express.Router();

router.post("/create", createCampaign);
router.get("/", getCampaigns);
router.get("/active", getActiveCampaign);

export default router;