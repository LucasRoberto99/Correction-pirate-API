import { body, param } from "express-validator";

const RANKS = ["captain", "first mate", "quartermaster", "boatswain", "gunner"];

export const createPirateValidation = [
  body("name")
    .notEmpty()
    .withMessage("Le nom est obligatoire")
    .isLength({ min: 3 })
    .withMessage("Le nom doit faire au moin 3 de long")
    .trim(),

  body("age")
    .notEmpty()
    .withMessage("L'âge est obligatoire")
    .isInt({ min: 18, max: 100 })
    .withMessage("L'âge doit être entre 18 et 100"),

  body("rank")
    .notEmpty()
    .withMessage("Le rang est obligatoire")
    .isIn(RANKS)
    .withMessage("Le rang souhaité n'est pas valide"),

  body("shipId")
    .optional()
    .isMongoId()
    .withMessage("shipId doit être un ID valide"),
];

export const updatePirateValidation = [
  param("id").isMongoId().withMessage("ID pirate invalide"),

  body("name")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Le nom doit faire au moins 3 caractères")
    .trim(),

  body("age")
    .optional()
    .isInt({ min: 18, max: 100 })
    .withMessage("L'âge doit être entre 18 et 100"),

  body("rank")
    .optional()
    .isIn(RANKS)
    .withMessage(`Le rang doit être : ${RANKS.join(", ")}`),

  body("shipId")
    .optional()
    .isMongoId()
    .withMessage("shipId doit être un ID valide"),
];

export const getPirateValidation = [
  param("id").isMongoId().withMessage("ID pirate invalide"),
];
