import Joi from 'joi';
import { validateSchemaForApp, validationSchemaCsrf } from '@tiimiit-nestjs-toolkit/paas';

export const validationSchema = validateSchemaForApp({
  ...validationSchemaCsrf,
  NESTJS_API_URL: Joi.string().required(),
  NESTJS_API_URL_LIVENESS: Joi.string().required(),
});
