import { CacheProvider } from "./cache-provider";
import { CacheKeys } from "./cache-key";
import { logger } from "../../configs/logger";
import { HOURS_6 } from "../constantes";

export class CacheStartup {
    
    private static async getDataExample(exampleRepository: ExampleRepository) {
        return await exampleRepository.getData();
    }

    static async initialize(exampleRepository: ExampleRepository) {
        const cache = CacheProvider.getInstance();
        logger.info("Inicializando cache...");

        // preload
        const data = await this.getDataExample(exampleRepository);

        cache.set(
            CacheKeys.EXAMPLE_DATA,
            data
        );

        // auto refresh
        const ttl = process.env.CACHE_REFRESH_INTERVAL_MS ? parseInt(process.env.CACHE_REFRESH_INTERVAL_MS) : HOURS_6;

        cache.startAutoRefresh(
            CacheKeys.EXAMPLE_DATA,
            () => this.getDataExample(exampleRepository),
            ttl
        );
    }
}
