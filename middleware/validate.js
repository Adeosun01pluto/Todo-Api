const Joi = require('joi');

const schemas = {
    addTodo: Joi.object({
        name: Joi.string().trim().min(1).required().messages({
            'string.empty': 'Todo name cannot be empty',
            'any.required': 'Todo name is required',
        }),
    }),
    updateTodo: Joi.object({
        name: Joi.string().trim().min(1).messages({
            'string.empty': 'Todo name cannot be empty',
        }),
        completed: Joi.boolean(),
    }).or('name', 'completed'),
};

const validate = (schemaName) => (req, res, next) => {
    const { error } = schemas[schemaName].validate(req.body, { abortEarly: false });
    if (error) {
        const errors = error.details.map(detail => ({
            message: detail.message,
            path: detail.path[0],
        }));
        return res.status(400).json({ errors });
    }
    next();
};

module.exports = { validate, schemas };