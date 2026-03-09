import app from "./app.js";

import dotenv from 'dotenv';
dotenv.config();
import { sequelize }  from "./models/index.js";
 




sequelize.sync({force:false})
.then(()=>{
    app.listen(process.env.PORT || 3000, () =>{
    console.log(`Serveur disponible au port ${process.env.PORT}`);
});
console.log("Base de donnees synchronisee")
})
.catch((error)=>{
    console.error("Erreur lors de la synchronisation :", error);
});