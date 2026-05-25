import { MySQLORM } from 'atlas-mysql';

const orm = new MySQLORM({
    user: import.meta.env.DB_USER,
    password: import.meta.env.DB_PASS,
    host: import.meta.env.DB_HOST,
    database: import.meta.env.DB_NAME,
    port: import.meta.env.DB_PORT ? parseInt(import.meta.env.DB_PORT, 10) : 3306,
});

export default orm;