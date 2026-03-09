import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
{
  activeFrom: {
    type: Date,
    required: true
  },

  activeTill: {
    type: Date,
    required: true
  },

  isActive: {
    type: Boolean,
    default: true
  },

  showPopup: {
    type: Boolean,
    default: false
  },

  showMarquee: {
    type: Boolean,
    default: false
  },

  marqueeText: {
    type: String
  },

  marqueeLink: {
    type: String
  },

  marqueeColor: {
    type: String
  },

  marqueeGradient: {
    type: String
  },

  popupDesktopImage: {
    type: String
  },

  popupMobileImage: {
    type: String
  },

  popupClickUrl: {
    type: String
  }

},
{ timestamps: true }
);

export default mongoose.model("Campaign", campaignSchema);