import express, { Express, Request, Response, Router } from 'express';
import cors from 'cors';

type HttpMethod = 'get' | 'post' | 'put' | 'delete' | 'patch';

export class ExpressHttpClient {
    app: Express;
    router: Router;

    constructor() {
        this.app = express();
        this.router = Router();
        this.app.use(express.json());
        this.app.use(cors());
        this.app.use('/api', this.router);
    }

    on(method: HttpMethod, url: string, callback: Function): void {
        this.router[method](url, async (req: Request, res: Response) => {
            try {
                const output = await callback(req.params, req.body);
                res.json(output);
            } catch (error: any) {
                res.status(500).json({ error: error.message });
            }
        });
    }   

    getExpressApp(): Express {
        return this.app;
    }
}