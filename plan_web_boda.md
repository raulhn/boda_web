# Web Boda

## Introducción

Quiero construir una página web para mi boda, donde pueda compartir información importante con mis invitados, como la fecha, el lugar, el horario y otros detalles relevantes. Además, me gustaría incluir una sección para confirmar asistencia y un formulario de contacto para que los invitados puedan comunicarse conmigo fácilmente.

El acceso a la web y a la confirmación de asistencia será abierto para cualquiera que tenga el enlace, sin código de invitación.

La idea es que se utilice docker y docker compose para el despliegue de la aplicación, tanto del frontend como el backend.

## BACKEND

Para registrar las confirmaciones de asistencias se utilizara una base de datos mariadb, esquema WEB_BODA

### Tablas

- CONFIRMACION_ASISTENCIA: Tabla donde se registrará las confirmaciones de asistencia de los invitados.

| Nombre                  | Tipo         | Descripción                                                                            |
| ----------------------- | ------------ | -------------------------------------------------------------------------------------- |
| NID_CONFIRMACION        | INT          | Identificador único de la confirmación de asistencia, autoincrimental y clave primaria |
| NOMBRE                  | VARCHAR(100) | Nombre del invitado                                                                    |
| PRIMER_APELLIDO         | VARCHAR(100) | Primer apellido del invitado                                                           |
| ASISTIRE                | VARCHAR(1)   | Indica si el invitado asistirá (S/N), por defecto es S                                 |
| SEGUNDO_APELLIDO        | VARCHAR(100) | Segundo apellido del invitado                                                          |
| EMAIL                   | VARCHAR(255) | Correo electrónico del invitado; obligatorio                                           |
| TELEFONO                | VARCHAR(30)  | Teléfono del invitado; opcional                                                        |
| ALERGICAS_INTOLERANCIAS | VARCHAR(255) | Información sobre alergias o intolerancias alimentarias del invitado                   |
| HIJOS                   | INT          | Número de hijos que asistirán con el invitado, por defecto es 0                        |
| FECHA_CONFIRMACION      | DATETIME     | Fecha y hora en la que se registró o actualizó la confirmación                         |
| IDEMPOTENCY_KEY         | VARCHAR(255) | Clave obligatoria y única para evitar duplicados en las confirmaciones                 |

Restricciones:

- `EMAIL` será obligatorio y `UNIQUE`. Si ya existe, se rechazará la confirmación y se pedirá al invitado que contacte con los novios.
- `IDEMPOTENCY_KEY` será `NOT NULL` y `UNIQUE`.
- `HIJOS` tendrá como valor predeterminado `0` y no estará limitado.
- `ASISTIRE` solo admitirá los valores `S` o `N`.

- ACOMPANANTE: Tabla que almacenará los datos del acompañante del invitado principal. Cada invitado podrá registrar como máximo un acompañante.

| Nombre           | Tipo         | Descripción                                           |
| ---------------- | ------------ | ----------------------------------------------------- |
| NID_ACOMPANANTE  | INT          | Identificador único, autoincremental y clave primaria |
| NID_CONFIRMACION | INT          | Confirmación y clave foránea                          |
| NOMBRE           | VARCHAR(100) | Nombre del acompañante                                |
| PRIMER_APELLIDO  | VARCHAR(100) | Primer apellido del acompañante                       |
| SEGUNDO_APELLIDO | VARCHAR(100) | Segundo apellido, opcional                            |

`NID_CONFIRMACION` será `UNIQUE` en esta tabla y tendrá una clave foránea a `CONFIRMACION_ASISTENCIA`, garantizando un único acompañante por invitado.

- ROLES: Tabla donde se registrarán los roles de los usuarios administradores de la boda.

| Nombre     | Tipo         | Descripción                                                   |
| ---------- | ------------ | ------------------------------------------------------------- |
| NID_ROL    | INT          | Identificador único del rol, autoincrimental y clave primaria |
| NOMBRE_ROL | VARCHAR(100) | Nombre del rol (por ejemplo: Administrador, Invitado)         |

- USUARIOS: Tabla donde se registrarán los usuarios administradores de la boda.

| Nombre      | Tipo         | Descripción                                                       |
| ----------- | ------------ | ----------------------------------------------------------------- |
| NID_USUARIO | INT          | Identificador único del usuario, autoincrimental y clave primaria |
| USUARIO     | VARCHAR(100) | Nombre de usuario para acceder al sistema                         |
| PASSWORD    | VARCHAR(255) | Hash de la contraseña generado con bcrypt                         |
| NID_ROL     | INT          | Rol del usuario y clave foránea a `ROLES(NID_ROL)`                |

Las contraseñas nunca se almacenarán en texto plano. Se utilizará `bcrypt` para generar y verificar sus hashes.

- MENSAJES: Tabla donde se guardan los mensajes del formulario de contacto. Solo los puede ver el administrador.

| Nombre      | Tipo          | Descripción                                |
| ----------- | ------------- | ------------------------------------------ |
| NID_MENSAJE | INT           | Identificador único, autoincremental       |
| NOMBRE      | VARCHAR(100)  | Nombre de quien escribe                    |
| EMAIL       | VARCHAR(255)  | Correo de contacto                         |
| TELEFONO    | VARCHAR(30)   | Teléfono, opcional                         |
| MENSAJE     | VARCHAR(2000) | Texto del mensaje                          |
| FECHA_ENVIO | DATETIME      | Fecha y hora de envío                      |

Reglas adicionales:

- `ACOMPANANTE` incluye también `ALERGIAS_INTOLERANCIAS` (VARCHAR(255)); el campo de alergias del invitado incluye las de sus hijos.
- La columna de alergias de `CONFIRMACION_ASISTENCIA` se llama `ALERGIAS_INTOLERANCIAS`.
- `USUARIO` y `NOMBRE_ROL` son únicos. `HIJOS` no admite negativos.
- Con `ASISTIRE = N` no se registran acompañante, hijos ni alergias. El formulario no preselecciona la respuesta.
- El primer administrador se crea al arrancar el servidor a partir de las variables de entorno.
- El contador público cuenta personas que asisten (invitados, acompañantes e hijos).
- El administrador puede borrar confirmaciones (para corregirlas, el invitado vuelve a confirmar) y mensajes.
- Los formularios exigen aceptar el aviso de privacidad (las alergias son datos de salud).

Rutas adicionales: CONTACTO (pública), MENSAJES (administrador), GALERIA (listado público), borrado de imágenes subidas, confirmaciones y mensajes (administrador).

### Servidor

En la carpeta ./server

El servidor incluirá una limitación de las solicitudes por minuto para evitar ataques de denegación de servicio (DoS). Se utilizará un middleware para limitar el número de solicitudes que un cliente puede realizar en un período de tiempo determinado.
La estructura de servidor contará con tres carpetas principales: RUTAS, SERVLETS Y LOGICA:

- RUTAS: Contendrá los archivos que definen las rutas del servidor y cómo manejar las solicitudes HTTP.
- SERVLETS: Contendrá la gestión de las solicitudes HTTPS y se ocuparán de llamar a las funciónes de la lógica
- LOGICA: Contendrá la lógica de negocio de la aplicación, incluyendo la interacción con la base de datos y el procesamiento de datos.

Se incluira otra carpeta BD, que incluye la información para la conexión además de inclurse un wrapper que permite realizar consultas y modificaciones a la base de datos de manera más sencilla.

Se utilizará un servidor web con Node.js y Express para manejar las solicitudes del frontend y comunicarse con la base de datos. El servidor tendrá las siguientes rutas:

- LOGIN: Ruta para autenticar al administrador de la boda y permitirle acceder a las confirmaciones de asistencia. Se implementará un sistema de autenticación con JWT (JSON Web Tokens) para proteger esta ruta.

- CONFIRMAR_ASISTENCIA: Ruta para registrar la confirmación de asistencia de un invitado. Recibirá los datos del invitado y los almacenará en la tabla CONFIRMACION_ASISTENCIA. Se comprobará que no se registren duplicados utilizando la clave IDEMPOTENCY_KEY.

- OBTENER_CONFIRMACIONES: Ruta para obtener todas las confirmaciones de asistencia registradas en la base de datos. Esta ruta será utilizada por el frontend para mostrar la lista de invitados confirmados. Esta ruta solo podrá ser consultada por el administrador de la boda, por lo que se implementará un sistema de autenticación para protegerla.

- OBTENER_NUM_CONFIRMACIONES: Ruta pública que devolverá únicamente un número con el total de confirmaciones de asistencia. No incluirá nombres, correos electrónicos, teléfonos ni ningún otro dato personal.

- SUBIR_IMAGEN_GALERIA: Ruta protegida para que el administrador pueda subir nuevas imágenes estáticas a la galería. Las imágenes se almacenarán como archivos, no en MariaDB, y se validarán el formato y el tamaño permitido.

## FRONTEND

En la carpeta ./web
El frontend de la página web se realizará en REACT, utilizando componentes funcionales y hooks para manejar el estado y los efectos secundarios. Se utilizará React Router para manejar la navegación entre las diferentes secciones de la página web.

La estructura incluirá las siguientes carpetas:

- COMPONENTES: Contendrá los componentes reutilizables de la aplicación, como botones, formularios y tarjetas de invitado.
- SERVICIOS: Contendrá los servicios que se encargan de realizar las solicitudes HTTP al backend y manejar la lógica de negocio relacionada con los datos.
- HOOKS: Contendrá los hooks personalizados que se utilizarán para manejar el estado y los efectos secundarios de la aplicación.

Dentro del directorio de COMPONENTES se incluirá una carpeta que incluir componentes comunes, componentes como:

- ENTRADA_TEXTO: Componente input customizado para el formulario
- CARD: Componente para mostrar información en forma de tarjeta
- BOTON: Componente para mostrar botones customizados
- BOTON_RADIO: Boton customizado para seleccionar opciones de tipo radio
- CHECKBOX: Componente para mostrar checkboxes customizados
- DATATABLE: Componente común para mostrar tablas de datos y exportar su información a Excel.
- COMBO_BOX: Componente para mostrar un combobox customizado
- IMAGEN: Componente para mostrar imágenes de manera responsive

Todos estos componentes comunes se encontrarán en un fichero javascript dentro de la capreta de componentes comunes, tambien dentro del mismo directorio se creará un fichero css donde se incluirán todos los estilos.

Se incluirá una menú para poder navegar entre las diferentes secciones de la página web, como la sección de confirmación de asistencia, la galería de fotos y la sección de información sobre los novios, información sobre el lugar de la boda.

Se incluirá una zona privada de administración protegida mediante autenticación. El administrador podrá consultar el listado de invitados y sus confirmaciones mediante un `DATATABLE`, además de exportar esa información a un fichero Excel. Esta zona solo será accesible para usuarios con rol de administrador.

Todos los componentes de la aplicación diferenciarán entre fichero javascript y fichero css, para mantener una estructura clara y organizada. Los componentes específicos de la aplicación se encontrarán en sus propias carpetas dentro del directorio de COMPONENTES, cada uno con su propio fichero javascript y css.

La boda se celbrará el 23 de Octubre de 2027, a las 12:00, por lo que la página web incluirá un contador regresivo hasta la fecha del evento, para que los invitados puedan ver cuánto tiempo falta para la boda. Además, se incluirá una sección de galería de fotos y un mapa con la ubicación del lugar de la boda.

El lugar de celebración será la parroquia del Rosario de Torre Pacheco, y la celebración en la Finca Jurosa, cerca del Jimenado, por lo que se incluirá un mapa interactivo con la ubicación exacta del lugar y la posibilidad de obtener indicaciones para llegar desde diferentes ubicaciones.

Los novios son Laura Martínez Lledó y Raúl Hernández Navarro dos músicos de la banda del pasico de Torre Pacheco, por lo que se incluirá una sección con información sobre ellos y su historia de amor.

Se incluirá una galería con imágenes de la pareja y de momentos importantes de su relación.
Las imágenes iniciales de la galería serán estáticas y se guardarán como archivos. Si se habilita la subida de nuevas imágenes, únicamente el administrador podrá añadirlas a la galería; los invitados no podrán subir imágenes.

Antes de enviar el formulario de confirmación se mostrará un mensaje para que el invitado revise sus datos y su respuesta. Si rechaza la invitación por error, deberá contactar con los novios para solicitar la corrección.

La idea es que la web utilice estilos modernos y responsivos, incluendo animaciones y transiciones suaves para mejorar la experiencia del usuario.

Me gustaría que incluse una animación al entrar en la web mostrando la apertura de un sobre, simulando la recepción de una invitación de boda. Esta animación se reproducirá al cargar la página y luego se mostrará el contenido principal de la web.
