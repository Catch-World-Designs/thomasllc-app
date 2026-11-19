const http = require("node:http");

if (!process.env.NODE_ENV) process.env.NODE_ENV = "production";

const next = require("next");

const port = Number(process.env.PORT || 3000);
const hostname = process.env.APP_HOST || "0.0.0.0";
const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

app.prepare()
  .then(() => {
    const server = http.createServer((request, response) => handle(request, response));

    server.listen(port, hostname, () => {
      console.log(`Thomas Everette Jr., LLC is running on ${hostname}:${port}`);
    });

    const shutdown = () => {
      server.close(() => process.exit(0));
    };

    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  })
  .catch((error) => {
    console.error("Application failed to start.", error);
    process.exit(1);
  });
