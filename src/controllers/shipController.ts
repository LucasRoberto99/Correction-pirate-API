import { Request, Response, NextFunction } from "express";
import * as shipService from "../services/shipService";

export const getShips = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ships = await shipService.getAllShips();
    res.json(ships);
  } catch (err) {
    next(err);
  }
};

export const getShipById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ship = await shipService.getShipById(req.params.id as string);
    if (!ship) {
      return res.status(404).json({ message: "Navire non trouvé" });
    }
    res.json(ship);
  } catch (err) {
    next(err);
  }
};

export const getShipPirates = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ship = await shipService.getShipById(req.params.id as string);
    if (!ship) {
      return res.status(404).json({ message: "Navire non trouvé" });
    }
    const pirates = await shipService.getShipPirates(req.params.id as string);
    res.json(pirates);
  } catch (err) {
    next(err);
  }
};

export const createShip = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ship = await shipService.createShip(req.body);
    res.status(201).json(ship);
  } catch (err) {
    next(err);
  }
};

export const updateShip = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ship = await shipService.updateShip(
      req.params.id as string,
      req.body,
    );
    if (!ship) {
      return res.status(404).json({ message: "Navire non trouvé" });
    }
    res.json(ship);
  } catch (err) {
    next(err);
  }
};

export const deleteShip = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ship = await shipService.deleteShip(req.params.id as string);
    if (!ship) {
      return res.status(404).json({ message: "Navire non trouvé" });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
