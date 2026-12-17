import swaggerJSDoc from 'swagger-jsdoc';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// path.sep is "\" on Windows, so no backslash needs typing
const routesGlob = path.join(__dirname, '../Routes/*.js').replaceAll(path.sep, '/');


const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Personal Finance Tracker',
            version: '1.0.0',
            description: 'API documentation for our Personal Finance Tracker backend'
        },
        servers: [
            {
                url: '/'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ]
    },
    apis: [routesGlob]
};

export const swaggerSpec = swaggerJSDoc(options);