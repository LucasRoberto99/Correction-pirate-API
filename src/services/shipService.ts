import Ship, { IShip } from "../models/Ship";
import Pirate, { IPirate } from "../models/Pirate";

export const getAllShips = async (): Promise<IShip[]> => {
  return await Ship.find();
};

export const getShipById = async (id: string): Promise<IShip | null> => {
  return await Ship.findById(id);
};

export const getShipPirates = async (id: string): Promise<IPirate[]> => {
  return await Pirate.find({ shipId: id });
};

export const createShip = async (data: {
  name: string;
  type: string;
  crewCapacity: number;
  cannons: number;
}): Promise<IShip> => {
  const ship = new Ship(data);
  await ship.save();
  return ship;
};

export const updateShip = async (
  id: string,
  data: Partial<{
    name: string;
    type: string;
    crewCapacity: number;
    cannons: number;
  }>,
): Promise<IShip | null> => {
  return await Ship.findByIdAndUpdate(id, data, { new: true });
};

export const deleteShip = async (id: string): Promise<IShip | null> => {
  // Vérifier qu'aucun pirate n'est affecté à ce navire
  const piratesOnShip = await Pirate.countDocuments({ shipId: id });
  if (piratesOnShip > 0) {
    throw new Error(
      `Impossible de supprimer : ${piratesOnShip} pirate(s) affecté(s) à ce navire`,
    );
  }
  return await Ship.findByIdAndDelete(id);
};
