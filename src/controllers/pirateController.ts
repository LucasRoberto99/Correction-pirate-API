import { Request, Response, NextFunction } from "express";
import {
  createPirate,
  deletePirate,
  getAllPirates,
  getPirateById,
  updatePirate,
} from "../services/pirateService";

export const getPiratesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const pirates = await getAllPirates();
    res.json(pirates);
  } catch (error) {
    next(error);
  }
};

export const getPirateByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const pirate = await getPirateById(req.params.id as string);

    if (!pirate) {
      return res.status(404).json({ message: "Pirate non trouvé" });
    }
    res.json(pirate);
  } catch (error) {
    next(error);
  }
};

export const createPirateController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const pirate = await createPirate(req.body);
    res.status(201).json(pirate);
  } catch (error) {
    next(error);
  }
};

export const updatePirateController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const pirate = await updatePirate(req.params.id as string, req.body);
    if (!pirate) {
      return res.status(404).json({ message: "Pirate non trouvé" });
    }
    res.json(pirate);
  } catch (error) {
    next(error);
  }
};

export const deletePirateController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const pirate = await deletePirate(req.params.id as string);
    if (!pirate) {
      return res.status(404).json({ message: "Pirate non trouvé" });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
