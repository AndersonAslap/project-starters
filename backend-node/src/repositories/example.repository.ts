import { DatabaseConnection } from "../configs/database-oracle";

export class ExampleRepository {

    constructor(readonly db: DatabaseConnection) {}

    async getData() {
        const query = `
            SELECT 
                id, 
                name, 
                TO_CHAR(created_at, 'DD/MM/YYYY') AS created_at
            FROM example_table
        `;
        const result = await this.db.execute(query);
        return result.rows.map((row: any) => ({
            id: row.ID,
            name: row.NAME,
            created_at: row.CREATED_AT
        }));
    }
}   