// import logger from "../utils/logger";
import AppDataSource from "./datasource";
 
export const initializeDatabase = async () => {
    const dataSource = await AppDataSource.initialize();
    // logger.info("Database connected");
    return dataSource;
};
 
 