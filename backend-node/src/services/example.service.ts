import { CacheKeys } from "../shared/cache/cache-key";
import { CacheProvider } from "../shared/cache/cache-provider";

export class ExampleService {

    constructor(
        readonly cache: CacheProvider,
        readonly exampleRepository: ExampleRepository
    ) {}

    async getData() {
        const cacheKey = CacheKeys.EXAMPLE_DATA;
        const cachedData = this.cache.get(cacheKey);
        if (cachedData) {
            return cachedData;
        }
        const data = await this.exampleRepository.getData();
        this.cache.set(cacheKey, data, 60);
        return data;
    }
}