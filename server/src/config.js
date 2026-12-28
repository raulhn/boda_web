const env = process.env;

export const config = {
  puerto: Number(env.PORT ?? 3000),
  db: {
    host: env.DB_HOST ?? 'localhost',
    port: Number(env.DB_PORT ?? 3306),
    user: env.DB_USER ?? 'boda',
    password: env.DB_PASSWORD ?? '',
    database: 'WEB_BODA',
  },
  jwtSecret: env.JWT_SECRET ?? '',
  admin: { usuario: env.ADMIN_USER, password: env.ADMIN_PASSWORD },
  dirSubidas: env.UPLOADS_DIR ?? 'uploads',
  // Number of reverse proxies in front of the server, needed to rate limit by real client IP
  proxies: Number(env.TRUST_PROXY ?? 1),
  limites: {
    general: Number(env.RATE_LIMIT ?? 120),
    login: Number(env.RATE_LIMIT_LOGIN ?? 5),
    formularios: Number(env.RATE_LIMIT_FORMS ?? 10),
  },
};

export function validarConfig() {
  if (config.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET debe tener al menos 32 caracteres');
  }
}
