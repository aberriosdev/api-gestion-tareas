const express = require("express");
const sequelize = require("./src/config/database"); 
const tareaRoutes = require("./src/routes/tareasRoutes"); 

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/tareas", tareaRoutes);

sequelize.sync().then(() => {
    console.log("Base de datos conectada y sincronizada");
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error("Error al conectar la base de datos:", err);
});