import mongoose, { Schema, Document } from "mongoose";

export interface IPirate extends Document {
  name: string;
  age: number;
  rank: "captain" | "first mate" | "quartermaster" | "boatswain" | "gunner";
  shipId?: mongoose.Types.ObjectId;
}

const pirateSchema = new Schema<IPirate>(
  {
    name: {
      type: String,
      required: true,
      minlength: 3,
    },
    age: {
      type: Number,
      required: true,
      min: 18,
      max: 100,
    },
    rank: {
      type: String,
      required: true,
      enum: ["captain", "first mate", "quartermaster", "boatswain", "gunner"],
    },
    shipId: {
      type: Schema.Types.ObjectId,
      ref: "Ship",
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.model<IPirate>("Pirate", pirateSchema);
