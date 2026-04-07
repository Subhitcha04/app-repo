const http = require("http");

const PORT = process.env.PORT || 3000;
const VERSION = process.env.APP_VERSION || "v1.0.0";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    // Health check endpoint — Kubernetes uses this to verify the pod is ready
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "healthy", version: VERSION }));
    return;
  }

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <!DOCTYPE html>
      <html>
        <head><title>GitOps Demo App</title>
          <style>
            body { font-family: Arial, sans-serif; background: #0D1B2A; color: #fff;
                   display: flex; align-items: center; justify-content: center;
                   height: 100vh; margin: 0; flex-direction: column; gap: 1rem; }
            h1   { color: #00BCD4; font-size: 2.5rem; margin: 0; }
            p    { color: #B0BEC5; font-size: 1.1rem; }
            .version { background: #152030; border: 1px solid #00BCD4;
                       padding: 0.5rem 1.5rem; border-radius: 8px;
                       color: #00BCD4; font-family: monospace; font-size: 1rem; }
          </style>
        </head>
        <body>
          <h1>GitOps Demo App</h1>
          <p>One git push. Zero manual deploys. Your pipeline, live.</p>
          <div class="version">Version: ${VERSION}</div>
          <p style="color:#607D8B; font-size:0.9rem;">
            Docker &bull; Kubernetes &bull; Argo CD &bull; GitOps
          </p>
        </body>
      </html>
    `);
    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, () => {
  console.log(`[INFO] Server running on http://localhost:${PORT}`);
  console.log(`[INFO] Version: ${VERSION}`);
  console.log(`[INFO] Health check: http://localhost:${PORT}/health`);
});
