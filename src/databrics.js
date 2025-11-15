import { DBSQLClient } from '@databricks/sql';

const serverHostname = process.env.DATABRICKS_SERVER_HOSTNAME;
const httpPath = process.env.DATABRICKS_HTTP_PATH;
const token = process.env.DATABRICKS_TOKEN;

if (!token || !serverHostname || !httpPath) {
  throw new Error(
    'Cannot find Server Hostname, HTTP Path, or ' +
      'personal access token. ' +
      'Check the environment variables DATABRICKS_SERVER_HOSTNAME, ' +
      'DATABRICKS_HTTP_PATH, and DATABRICKS_TOKEN.',
  );
}

const client = new DBSQLClient();
const connectOptions = {
  token: token,
  host: serverHostname,
  path: httpPath,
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
