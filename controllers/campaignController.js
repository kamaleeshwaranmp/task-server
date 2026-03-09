import Campaign from "../models/Campaign.js";

//creat
export const createCampaign = async (req, res) => {
  try {

    const campaign = new Campaign(req.body);

    await campaign.save();

    res.status(201).json({
      success: true,
      message: "Campaign created successfully",
      data: campaign
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



//getall-
export const getCampaigns = async (req, res) => {
  try {

    const campaigns = await Campaign.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: campaigns
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};



//active
export const getActiveCampaign = async (req, res) => {
  try {

    const now = new Date();

    const campaign = await Campaign.findOne({
      isActive: true,
      activeFrom: { $lte: now },
      activeTill: { $gte: now }
    });

    res.status(200).json({
      success: true,
      data: campaign
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};