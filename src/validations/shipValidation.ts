import { body, param } from "express-validator";

const SHIP_TYPES = ["galleon", "frigate", "sloop", "brig", "schooner"];

export const createShipValidation = [
  body("name")
    .notEmpty()
    .withMessage("Le nom est obligatoire")
    .isLength({ min: 5 })
    .withMessage("Le nom doit faire au moins 5 caractères")
    .trim(),

  body("type")
    .notEmpty()
    .withMessage("Le type est obligatoire")
    .isIn(SHIP_TYPES)
    .withMessage(`Le type doit être : ${SHIP_TYPES.join(", ")}`),

  body("crewCapacity")
    .notEmpty()
    .withMessage("La capacité d'équipage est obligatoire")
    .isInt({ min: 5, max: 100 })
    .withMessage("La capacité doit être entre 5 et 100"),

  body("cannons")
    .notEmpty()
    .withMessage("Le nombre de canons est obligatoire")
    .isInt({ min: 0, max: 50 })
    .withMessage("Le nombre de canons doit être entre 0 et 50"),
];

export const updateShipValidation = [
  param("id").isMongoId().withMessage("ID navire invalide"),

  body("name")
    .optional()
    .isLength({ min: 5 })
    .withMessage("Le nom doit faire au moins 5 caractères")
    .trim(),

  body("type")
    .optional()
    .isIn(SHIP_TYPES)
    .withMessage(`Le type doit être : ${SHIP_TYPES.join(", ")}`),

  body("crewCapacity")
    .optional()
    .isInt({ min: 5, max: 100 })
    .withMessage("La capacité doit être entre 5 et 100"),

  body("cannons")
    .optional()
    .isInt({ min: 0, max: 50 })
    .withMessage("Le nombre de canons doit être entre 0 et 50"),
];

export const getShipValidation = [
  param("id").isMongoId().withMessage("ID navire invalide"),
];
