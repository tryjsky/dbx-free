import { DBSQLClient } from '@databricks/sql';

const serverHostname = process.env.DATABRICKS_HOST;
const clientId = process.env.DATABRICKS_CLIENT_ID;
const clientSecret = process.env.DATABRICKS_CLIENT_SECRET;
const warehouseId = process.env.WAREHOUSE_ID;

if (!clientId || !clientSecret || !serverHostname || !warehouseId) {
  throw new Error(
    'Cannot find Server Hostname, HTTP Path, ' +
      'OAuth Client ID or Secret in the environment variables. ' +
      'Check the environment variables DATABRICKS_HOST, ' +
      'WAREHOUSE_ID, ' +
      'DATABRICKS_CLIENT_ID and DATABRICKS_CLIENT_SECRET.',
  );
}

const client = new DBSQLClient();
const connectOptions = {
  authType: 'databricks-oauth',
  host: serverHostname,
  path: '/sql/1.0/warehouses/' + warehouseId,
  oauthClientId: clientId,
  oauthClientSecret: clientSecret,
};

client.connect(connectOptions).catch((err) => {
  throw new Error(`Failed to connect to Databricks: ${err}`);
});

export const executeStatement = async (statement = 'SELECT 1') => {
  try {
    const session = await client.openSession();

    const queryOperation = await session.executeStatement(statement, {
      runAsync: true,
    });

    const result = await queryOperation.fetchAll();
    await queryOperation.close();

    console.table(result);

    await session.close();
    // await client.close();

    return result;
  } catch (err) {
    throw new Error(`Failed to execute statement: ${err}`);
  }
};
