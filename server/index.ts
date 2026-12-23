import express from "express";
import fs from "fs";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Redirect trailing $ to clean URL (Fix for maqsadalhramein.com/$)
  app.use((req, res, next) => {
    if (req.path.endsWith('$')) {
      const cleanPath = req.path.replace(/\$$/, '') || '/';
      console.log(`Redirecting from ${req.path} to ${cleanPath}`);
      return res.redirect(301, cleanPath);
    }
    next();
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  // الصفحات المُسبقة التصيير (prerender): قدّم ملفها مباشرة على المسار النظيف
  // بدون إعادة توجيه بشرطة مائلة، حتى يطابق العنوان الـcanonical
  const prerendered = new Map<string, string>();
  const collectPrerendered = (dir: string, prefix: string) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const sub = path.join(dir, entry.name);
      const indexFile = path.join(sub, "index.html");
      if (fs.existsSync(indexFile)) {
        prerendered.set(`${prefix}/${entry.name}`, indexFile);
      }
      collectPrerendered(sub, `${prefix}/${entry.name}`);
    }
  };
  collectPrerendered(staticPath, "");

  app.use((req, res, next) => {
    const file = prerendered.get(req.path.replace(/\/$/, "") || "/");
    if (file && req.path !== "/") {
      return res.sendFile(file);
    }
    next();
  });

  app.use(express.static(staticPath));

  // Unknown routes return a real HTTP 404 status with the Arabic 404 page
  app.get("*", (_req, res) => {
    const notFoundFile = path.join(staticPath, "404.html");
    if (fs.existsSync(notFoundFile)) {
      return res.status(404).sendFile(notFoundFile);
    }
    return res.status(404).sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
