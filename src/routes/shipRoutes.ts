import { Router } from "express";
import * as shipController from "../controllers/shipController";
import validate from "../middlewares/validate";
import {
  createShipValidation,
  updateShipValidation,
  getShipValidation,
} from "../validations/shipValidation";

const router = Router();

router.get("/", shipController.getShips);

router.get("/:id", getShipValidation, validate, shipController.getShipById);

router.get(
  "/:id/pirates",
  getShipValidation,
  validate,
  shipController.getShipPirates,
);

router.post("/", createShipValidation, validate, shipController.createShip);

router.put("/:id", updateShipValidation, validate, shipController.updateShip);

router.delete("/:id", getShipValidation, validate, shipController.deleteShip);

export default router;
