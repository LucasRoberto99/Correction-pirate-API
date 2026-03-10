import Pirate, { IPirate } from "../models/Pirate";

export const getAllPirates = async (): Promise<IPirate[]> => {
  return await Pirate.find();
};

export const getPirateById = async (id: string) => {
  return await Pirate.findById(id);
};

export const createPirate = async (data: {
  name: string;
  age: number;
  rank: string;
  shipId?: string;
}) => {
  const pirate = new Pirate(data);
  await pirate.save();
  return pirate;
};

export const updatePirate = async (
  id: string,
  data: Partial<{
    name: string;
    age: number;
    rank: string;
    shipId: string;
  }>,
) => {
  return await Pirate.findByIdAndUpdate(id, data, { new: true });
};

export const deletePirate = async (id: string) => {
  return await Pirate.findByIdAndDelete(id);
};
