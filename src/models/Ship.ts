import mongoose, { Schema, Document } from "mongoose";

export interface IShip extends Document {
  name: string;
  type: "galleon" | "frigate" | "sloop" | "brig" | "schooner";
  crewCapacity: number;
  cannons: number;
}

const shipSchema = new Schema<IShip>(
  {
    name: {
      type: String,
      required: true,
      minlength: 5,
    },
    type: {
      type: String,
      required: true,
      enum: ["galleon", "frigate", "sloop", "brig", "schooner"],
    },
    crewCapacity: {
      type: Number,
      required: true,
      min: 5,
      max: 100,
    },
    cannons: {
      type: Number,
      required: true,
      min: 0,
      max: 50,
    },
  },
  { timestamps: true },
);

export default mongoose.model<IShip>("Ship", shipSchema);
