// Asks a running server real questions. Usage: node hosted/smoke.mjs http://localhost:8080/mcp
const url = process.argv[2];
let session;
async function rpc(method, params, id) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      ...(session && { "mcp-session-id": session }),
    },
    body: JSON.stringify({ jsonrpc: "2.0", method, params, ...(id && { id }) }),
  });
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}`);
  session ??= res.headers.get("mcp-session-id");
  const data = (await res.text()).split("\n").find((l) => l.startsWith("data: "));
  return data && JSON.parse(data.slice(6)).result;
}
await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "smoke", version: "1" } }, 1);
await rpc("notifications/initialized", {});
const { tools } = await rpc("tools/list", {}, 2);
if (tools.map((t) => t.name).join() !== "get_docs") throw new Error(`unexpected tools: ${tools.map((t) => t.name)}`);
const libraries = tools[0].inputSchema.properties.library.enum;
console.log(`${libraries.length} libraries, tool list ${JSON.stringify(tools).length} characters`);

const questions = {
  swift: "actors", kotlin: "sealed classes", "kotlinx-coroutines": "StateFlow", talos: "upgrade",
  "argo-cd": "sync waves", helm: "include function", opentofu: "state locking", openbao: "kubernetes auth",
  "cloudnative-pg": "scheduled backups", sqlalchemy: "asyncio session", alembic: "autogenerate",
  pytest: "fixtures", celery: "retry", forgejo: "runner labels", fastapi: "dependencies", kubernetes: "pod disruption budget",
};
let bad = 0;
for (const [name, topic] of Object.entries(questions)) {
  const library = libraries.find((l) => l.replace(/@[^@]*$/, "") === name);
  const out = library && (await rpc("tools/call", { name: "get_docs", arguments: { library, topic } }, 3));
  const hit = out && JSON.parse(out.content[0].text).results?.[0]?.title;
  if (!hit) bad++;
  console.log(`${hit ? "ok  " : "FAIL"} ${library ?? `${name} (missing)`}: ${topic} -> ${hit}`);
}
process.exit(bad ? 1 : 0);
