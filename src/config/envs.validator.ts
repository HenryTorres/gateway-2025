import 'dotenv/config';
import * as joi from 'joi';

// 1. Definimos la interfaz para las variables de entorno
interface IEnvironmentVars {
    HOST: string;
    PORT: number;
    PRODUCTS_MS_HOST: string;
    PRODUCTS_MS_PORT: number;
}

// 2. Definimos el esquema de validación para las variables de entorno
const envsSchema = joi.object<IEnvironmentVars>({
    HOST: joi.string().required(),
    PORT: joi.number().required(),
    PRODUCTS_MS_HOST: joi.string().required(),
    PRODUCTS_MS_PORT: joi.number().required(),
}).unknown(true)

// Validamos las variables de entorno
const { error, value } = envsSchema.validate(process.env);

// Si hay un error, lanzamos una excepción con el mensaje de error
if (error)
    throw new Error(`Error de validación de variables de entorno: ${error}`);

// Si pasa la validación capturamos los valores de process.env completo
const environmentVars: IEnvironmentVars = value;

// Exportamos solo las variables de entorno que necesitamos
export const envVars = {
    HOST: environmentVars.HOST,
    PORT: environmentVars.PORT,
    PRODUCTS_MS_HOST: environmentVars.PRODUCTS_MS_HOST,
    PRODUCTS_MS_PORT: environmentVars.PRODUCTS_MS_PORT,
}