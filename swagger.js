import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'API Gestion de Produits',
        version: '1.0.0',
        description: 'Documentation de mon projet Node.js avec MySQL',
      },
      servers: [
        {
          url: 'http://localhost:4000', // Assure-toi que c'est le bon port
        },
      ],
    },
    // Indique ici le chemin vers tes fichiers de routes pour qu'il les lise
    apis: [], 
    explorer: true 
  };


const  swaggerSpec  =  swaggerJsdoc( options ) ;
export default swaggerSpec;