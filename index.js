import express from 'express';
import{HOST_SERVER, SERVER_PORT} from "./src/config/credentials.js";
const app = express();

app.listen(SERVER_PORT, () => {
    console.log("Servidor funcionando de forma correcta")
    console.log(HOST_SERVER + SERVER_PORT)
})