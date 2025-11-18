# dbx‑free

A lightweight **Node.js + Express** demo that shows how to build and deploy a Databricks App on the Databricks Free Edition workspace.  
The app serves a chart page, pulls time‑series data from Databricks, and can be deployed automatically to your workspace via the Databricks Git folder.

> **Supported Databricks release** – the _Free Edition_ (no‑cluster).  
> The repository can also be used as a starting point for any Databricks App.

---

## 📊 Features

| Feature         | Description                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------ |
| Chart page      | Renders a simple chart using JavaScript and Express.js                                           |
| Databricks data | Pulls time‑series data from a Databricks SQL warehouse using the OAuth 2.0 flow                  |
| CI/CD           | When pushed to GitHub, the app can be automatically deployed to the _Databricks Apps_ Git folder |

---

## 🚀 Getting Started

1. **Create a Git folder** in your Databricks workspace by cloning the repository.

2. **Create a Databricks App compute** (Compute → Apps) and point it at the Git folder you just created.

3. **Generate an OAuth secret** for a service principal (User Settings → Identity and access → Service principals) – you’ll need the generated _Secret_.

4. **Add secrets to GitHub** – store the following in the repository’s _Secrets_ (or in your local `.env` file if you run locally):

   | GitHub Actions | Variable Name      | Meaning             | Example                               |
   | -------------- | ------------------ | ------------------- | ------------------------------------- |
   | Variables      | `DATABRICKS_HOST`  | Workspace host name | `dbc-12345-6789.cloud.databricks.com` |
   | Secrets        | `DATABRICKS_USER`  | Workspace user name | `user@example.com`                    |
   | Secrets        | `DATABRICKS_TOKEN` | OAuth client secret | `0011223344556677`                    |
   | Secrets        | `WAREHOUSE_ID`     | SQL Warehouse ID    | `00112233445`                         |

   > For local development, copy `.env.example` to `.env` and set the values there. Do **not** commit the real `.env`.

5. **Run the app**

   ```bash
   npm install
   npm start   # or node app.js
   ```

   Open <http://localhost:3000> and you’ll see the chart page.

6. **Deploy to Databricks Apps** – push to GitHub; the CI pipeline (Git‑Hub Actions or Databricks‑Git integration) will deploy the repo to the Databricks Git folder automatically.

---

## 📁 Project Structure

```text
.
├── app.js                     # Express server
├── src
│   └── databrics.js          # Databricks client wrapper
├── static
│   └── index.html            # Minimal front‑end
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

---

## 🛠️ Extending the App

- **Add more charts** – copy `static/index.html` or add new pages.
- **Run custom SQL** – use the `executeStatement()` helper in `src/databrics.js`.
- **Integrate with other services** – use Express middleware to connect to other APIs.

---

## 📜 License

Apache 2.0
