import { body } from "express-validator";

export const validateMessage = [
 body("userName").trim()
 .isAlpha().withMessage("First name must contain only letters")
 .isLength({min:1, max: 200}).withMessage("First name must be between 1 to 30 characters only"),
 body("userText").trim()
 .isLength({min:1, max: 200}).withMessage("Display message must be between 1 to 50 characters only"),
 body("messageDetail").trim()
 .isLength({min:1, max:300}).withMessage("Message must be between 1 to 300")
];