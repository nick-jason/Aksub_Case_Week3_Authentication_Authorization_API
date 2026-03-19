import Joi from 'joi'

export const UserValidateSchema = Joi.object({
    username: Joi.string()
        .trim()
        .min(3)
        .max(100)
        .required()
        .messages({
            'string.min': 'Username must be at least 3 characters',
            'string.max': 'Username must be at most 100 characters',
            'any.required': 'Username is required'
        }),

    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.email': 'Invalid email format',
            'any.required': 'Email is required'
        }),

    password: Joi.string()
        .min(8)
        .pattern(/[A-Z]/, 'uppercase')
        .pattern(/[0-9]/, 'number')
        .required()
        .messages({
            'string.min': 'Password must be at least 8 characters',
            'string.pattern.name': 'Password must contain at least 1 uppercase letter and 1 number',
            'any.required': 'Password is required'
        }),

    role: Joi.string()
        .valid('reader', 'writer', 'editor', 'admin')
        .required()
        .messages({
            'any.only': 'Invalid role, must be either reader, writer, editor, or admin',
            'any.required': 'Role is required'
        }),

    dateOfBirth: Joi.date()
        .iso()
        .required()
        .messages({
            'string.isoDate': 'Invalid date format',
            'any.required': 'Date of birth is required'
        })
})