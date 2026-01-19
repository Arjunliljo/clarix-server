import mongoose from "mongoose";

const ImageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  alt: { type: String }
});

const HeroSectionSchema = new mongoose.Schema({
  enabled: { type: Boolean, default: true },
  primaryHeadline: { type: String, maxLength: 100 },
  subHeadline: { type: String, maxLength: 350 }
});

const SecondSectionSchema = new mongoose.Schema({
  enabled: { type: Boolean, default: true },
  primaryHeadline: { type: String, maxLength: 100 },
  paragraph: { type: String, maxLength: 1000 },
  images: [ImageSchema]   // 3 images upload
});

const JobSchema = new mongoose.Schema({
  enabled: { type: Boolean, default: true },

  jobTitle: { type: String, required: true },
  companyName: { type: String, required: true },

  jobType: {
    type: String,
    enum: ["Full Time", "Part Time", "Internship", "Contract", "Freelance"],
    required: true
  },

  location: { type: String, required: true },
  companyWebsite: { type: String },

  aboutJob: { type: String, maxLength: 1000 },
  aboutYou: [{ type: String }]  // bullet points
});

const CareersPageSchema = new mongoose.Schema(
  {
    heroSection: HeroSectionSchema,
    secondSection: SecondSectionSchema,

    jobs: [JobSchema],

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft"
    }
  },
  { timestamps: true }
);

export default mongoose.model("CareersPage", CareersPageSchema);
