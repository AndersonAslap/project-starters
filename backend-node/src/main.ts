import { config } from "dotenv";
import { DatabaseConnection } from "./configs/database-oracle";
import { ExpressHttpClient } from "./configs/express-http-client";
import { CacheProvider } from "./shared/cache/cache-provider";
import { CacheStartup } from "./shared/cache/cache-startup";
import { ExampleRepository } from "./repositories/example.repository";

config();

export const createApp = async () => {
    const databaseConnection = new DatabaseConnection();
    await databaseConnection.init();

    const cacheProvider = CacheProvider.getInstance();

    const httpClient = new ExpressHttpClient();
    
    const exampleRepository = new ExampleRepository(databaseConnection);
    const exampleService = new ExampleService(cacheProvider, exampleRepository);
    new ExampleController(httpClient, exampleService);

    if (process.env.NODE_ENV === "production") {
        await CacheStartup.initialize(exampleRepository);
    }
    
    return {
        httpClient: httpClient.getExpressApp(),
        databaseConnection,
        cacheProvider
    };
}
