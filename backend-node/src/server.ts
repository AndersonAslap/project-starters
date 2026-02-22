import { logger } from "./configs/logger";
import { createApp } from "./main";
import { PORT_DEFAULT } from "./shared/constantes";

(async () => {
    try {
        const { httpClient, databaseConnection, cacheProvider } = await createApp();

        const PORT = process.env.PORT || PORT_DEFAULT;
        const server = httpClient.listen(PORT, () => {
            logger.info(`Server running on port ${PORT}`);
        });

        process.on("SIGINT", async () => {
            cacheProvider.clear();
            await databaseConnection.close();
            server.close(() => process.exit(0));
        });
    } catch (error: any) {
        logger.error("Falha crítica ao iniciar aplicação");
        logger.error(error.message);
        process.exit(1);
    }
})();
