import { DBSQLClient } from '@databricks/sql';

const serverHostname = process.env.DATABRICKS_SERVER_HOSTNAME;
const httpPath = process.env.DATABRICKS_HTTP_PATH;
const clientId = process.env.DATABRICKS_CLIENT_ID;
const clientSecret = process.env.DATABRICKS_CLIENT_SECRET;

if (!clientId || !clientSecret || !serverHostname || !httpPath) {
  throw new Error(
    'Cannot find Server Hostname, HTTP Path, ' +
      'OAuth Client ID or Secret in the environment variables. ' +
      'Check the environment variables DATABRICKS_SERVER_HOSTNAME, ' +
      'DATABRICKS_HTTP_PATH, DATABRICKS_TOKEN, ' +
      'DATABRICKS_CLIENT_ID and DATABRICKS_CLIENT_SECRET.',
  );
}

const client = new DBSQLClient();
const connectOptions = {
  authType: 'databricks-oauth',
  host: serverHostname,
  path: httpPath,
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
  } catch (err) {
    throw new Error(`Failed to execute statement: ${err}`);
  }
};
