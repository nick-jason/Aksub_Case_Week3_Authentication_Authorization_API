import Joi from 'joi'

export const NewsValidateSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(3)
        .max(100)
        .required()
        .messages({
            'string.base': 'Title must be a string',
            'string.min': 'Title must be at least 3 characters',
            'string.max': 'Title must be at most 100 characters',
            'string.empty': 'Title cannot be empty',
            'any.required': 'Title is required'
        }),

    content: Joi.string()
        .trim()
        .min(3)
        .max(255)
        .required()
        .messages({
            'string.base': 'Content must be a string',
            'string.min': 'Content must be at least 3 characters',
            'string.max': 'Content must be at most 255 characters',
            'string.empty': 'Content cannot be empty',
            'any.required': 'Content is required'
        }),
    
    writer: Joi.string()
        .trim()
        .min(3)
        .max(100)
        .required()
        .messages({
            'string.base': 'Writer must be a string',
            'string.min': 'Writer must be at least 3 characters',
            'string.max': 'Writer must be at most 100 characters',
            'string.empty': 'Writer cannot be empty',
            'any.required': 'Writer is required'
        }),

    thumbnail: Joi.string()
        .required()
        .messages({
            'string.base': 'Thumbnail must be a string (link)',
            'string.empty': 'Thumbnail cannot be empty',
            'any.required': 'Thumbnail is required'
        }),

    publishedStatus: Joi.boolean()
        .messages({
                'boolean.base': 'Published status must be a boolean (true / false)'
            })
})
