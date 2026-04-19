const http=require ("http");
const fs =require ("fs/promises");
const path =require("path");

const server = http.createServer(async (req, res) => {
    if (req.url === "/") {
        try {
            const data = await fs.readFile(path.join(__dirname, "data", "user.json"), "utf-8");
            const user = JSON.parse(data);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(user));
        } catch (err) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("Erreur serveur");
        }
    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Page non trouvée");
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Serveur en écoute sur le port ${PORT}`);
}); 