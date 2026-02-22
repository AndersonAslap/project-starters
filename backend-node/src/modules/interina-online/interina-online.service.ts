import { DatabaseContext } from "../../shared/database/database-context";
import { IDAOFactory } from "../../shared/factory/dao";
import { IInterinaOnlineService } from "./interfaces";

export class InterinaOnlineService implements IInterinaOnlineService {
    constructor(
        readonly dbContext: DatabaseContext,
        readonly daoFactory: IDAOFactory
    ) {}

    async getDataVolumetriaProcessada() {

        return this.dbContext.execute(async (conn) => {
            const interinaOnlineDAO = this.daoFactory.createInterinaOnlineDAO(conn);
            return await interinaOnlineDAO.getDataVolumetriaProcessada();
        });
    }
}

/*
async getDataVolumetriaProcessada() {
  const cached = this.cache.get("volumetria");
  if (cached) return cached;
  const data = await buscarBanco();
  this.cache.set("volumetria", data);
  return data;
}
*/