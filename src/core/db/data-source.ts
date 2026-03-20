import { DataSource, DataSourceOptions } from "typeorm";
import { envs } from "../../config/envs";
import { Incident } from "../entities/incident.entity";

export const dataSourceOptions: DataSourceOptions = {
    host: envs.DB_HOST,
    database: envs.DB_NAME,
    port: envs.DB_PORT, 
    username: envs.DB_USER,
    password: envs.DB_PASSWORD, 
    type: 'postgres',
    entities: [Incident],
    synchronize: false, 
    migrations: ["dist/core/db/migrations/*"]  //El lugar donde se encuentran mis migraciones pero en javascript
};

export const dataSource = new DataSource(dataSourceOptions);