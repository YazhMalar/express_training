import "reflect-metadata";
import { DataSource } from "typeorm";
import configVar from "./config/config";
 
const AppDataSource = new DataSource({
    type: "postgres",
    host: configVar.development.host,
    port: configVar.development.port,
    username: configVar.development.username,
    password: configVar.development.password,
    database: configVar.development.database,
    useUTC: true,
    synchronize: false,
    logging: false,
    entities: ["src/database/entities/**/*.ts"],
    migrations: ["src/database/migrations/**/*.ts"],
    subscribers: [],
});
 
export default AppDataSource;