import mongoose from "mongoose";

const infoSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
  },
  { timestamps: true },
);

const Info = mongoose.model("Info", infoSchema);

export default Info;
