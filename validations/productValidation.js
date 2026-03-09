
import Joi from "joi";

export const productSchema = Joi.object({
    name: Joi.string()
        .min(3)
        .max(30)
        .required(),
    price: Joi.number()
        .positive()
        .precision(2)
        .required(),
    category_id: Joi.number()
        .integer()
        .positive()
        .required()
});