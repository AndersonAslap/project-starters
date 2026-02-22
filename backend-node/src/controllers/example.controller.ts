import { ExpressHttpClient } from "../configs/express-http-client";

export class ExampleController {

    constructor(
        readonly httpClient: ExpressHttpClient,
        readonly service: ExampleService
    ) {
        httpClient.on("get", "/", async (params: any, data: any) => {
            const output = await this.service.getData();
            return { data: output };
        });
    }
}