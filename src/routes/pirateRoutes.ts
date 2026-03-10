import { Router } from "express";
import * as pirateController from "../controllers/pirateController";
import validate from "../middlewares/validate";
import {
  createPirateValidation,
  updatePirateValidation,
  getPirateValidation,
} from "../validations/pirateValidation";

const router = Router();

router.get("/", pirateController.getPiratesController);

router.get(
  "/:id",
  getPirateValidation,
  validate,
  pirateController.getPirateByIdController,
);

router.post(
  "/",
  createPirateValidation,
  validate,
  pirateController.createPirateController,
);

router.put(
  "/:id",
  updatePirateValidation,
  validate,
  pirateController.updatePirateController,
);

router.delete(
  "/:id",
  getPirateValidation,
  validate,
  pirateController.deletePirateController,
);

export default router;
