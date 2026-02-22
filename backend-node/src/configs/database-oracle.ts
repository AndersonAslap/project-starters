import oracledb, { Pool, Connection } from "oracledb";

export class DatabaseConnection {

  private pool!: Pool;

  async init() {
    
    oracledb.initOracleClient({
      libDir: "C:\\oracle\\instantclient"
    });

    this.pool = await oracledb.createPool({
      user: process.env.ORACLE_USER,
      password: process.env.ORACLE_PASSWORD,
      connectString: process.env.ORACLE_CONNECTION_STRING,
      poolMin: 1,
      poolMax: 5,
      poolIncrement: 1
    });
  }

  async query(sql: string, params?: any[]) {
    let conn: Connection | undefined;
    try {
      conn = await this.pool.getConnection();
      const result = await conn.execute(sql, params || [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (conn) {
        await conn.close();
      }
    }
  }

  async close() {
    if (this.pool) {
      await this.pool.close(0);
    }
  }
}
