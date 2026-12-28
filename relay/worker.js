import { DurableObject } from "cloudflare:workers";
import { Hub } from "./hub.js";
/** One room for everybody: the free plan covers one object that is always on. */
export class GroupRelay extends DurableObject {
  hub = new Hub();
  async fetch() {
    const { 0: client, 1: server } = new WebSocketPair();
    server.accept();
    this.hub.join(server);
    server.addEventListener("message", (e) => this.hub.message(server, e.data));
    for (const t of ["close", "error"]) server.addEventListener(t, () => this.hub.leave(server));
    return new Response(null, { status: 101, webSocket: client });
  }
}
export default {
  fetch(req, env) {
    if (new URL(req.url).pathname !== "/v1" || req.headers.get("Upgrade") !== "websocket") return new Response("ok\n");
    return env.RELAY.get(env.RELAY.idFromName("all")).fetch(req);
  }
};
