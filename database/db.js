const mongoose = require('mongoose');
require("dotenv").config()

if (!process.env.URI) {
    throw new Error("Variable de entorno URI no configurada en Vercel");
}

const clientDB = mongoose
    .connect(process.env.URI)
    .then((m)=> {
        console.log("db conectada")
        return m.connection.getClient()
    })
    .catch((e) => {
        console.error("Error conectando a la base de datos:", e)
        throw e
    })

module.exports = clientDB