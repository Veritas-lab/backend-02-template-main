const http = require("http");
const url = require("url");
const usersModule = require("./UsersModule");

const PORT = process.env.PORT || 3003;
const HOST = "127.0.0.1";

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const query = parsedUrl.query;
  const pathname = parsedUrl.pathname;

  if (pathname === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (pathname === "/") {
    await handleRootRequest(res, query);
  } else {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
    });
    res.end("Not Found");
  }
});

async function handleRootRequest(res, query) {
  const params = Object.keys(query);

  if (params.includes("hello")) {
    await handleHelloRequest(res, query.hello);
  } else if (params.includes("users")) {
    await handleUsersRequest(res);
  } else if (params.length === 0) {
    handleDefaultRequest(res);
  } else {
    handleOtherRequest(res);
  }
}

async function handleHelloRequest(res, name) {
  if (!name || name.trim() === "") {
    res.writeHead(400, {
      "Content-Type": "text/plain; charset=utf-8",
    });
    res.end("Enter a name");
  } else {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
    });

    res.end(`Hello, ${name}.`);
  }
}

async function handleUsersRequest(res) {
  try {
    const users = await usersModule.getUsers();
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify(users));
  } catch (error) {
    res.writeHead(500);
    res.end();
  }
}

function handleDefaultRequest(res) {
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
  });
  res.end("Hello, World!");
}

function handleOtherRequest(res) {
  res.writeHead(500);
  res.end();
}

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}/`);
  console.log(`Port: ${PORT} (from ${process.env.PORT ? "env" : "default"})`);
});

server.on("error", (error) => {
  console.error("Server error:", error);
});

process.on("SIGINT", () => {
  console.log("\nShutting down server...");
  server.close(() => {
    console.log("Server stopped");
    process.exit(0);
  });
});
