import { crearApp } from './app.js';
import { config, validarConfig } from './config.js';
import { crearAdministradorInicial } from './logica/usuarios.js';

validarConfig();
await crearAdministradorInicial();
crearApp().listen(config.puerto, () => console.log(`Servidor escuchando en el puerto ${config.puerto}`));
