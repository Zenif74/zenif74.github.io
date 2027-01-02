/* =====================================================================
   NETWORK_CONFIG: the only block a teacher needs to edit for multiplayer.
   Single-player never reads it and never opens a network connection.

   Signaling (host, port, path, secure): a small server that introduces the
   two players to each other. It carries no gameplay. The default is the free
   public PeerJS server. To run your own: npx peerjs --port 9000 --path /overtide
   STUN (iceServers, "stun:"): tells each device its public address.
   TURN (iceServers, "turn:"): relays all traffic when a network blocks direct
   connections, as many school networks do. TURN costs bandwidth, so none is
   included. Ask your network team for one and add it below. Anything written
   here is readable by every player, so use short-lived credentials only.
   ===================================================================== */
window.NETWORK_CONFIG = {
  host: '0.peerjs.com',        // signaling server name, without https://
  port: 443,
  path: '/',
  secure: true,                // true = wss/https. Needed when this page is served over https
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' }
    // { urls: 'turn:turn.example.org:3478', username: 'class', credential: 'short-lived-password' }
  ],
  connectionTimeoutMs: 5000,   // give up on creating or joining after this long
  silenceTimeoutMs: 6000,      // no message for this long = the other player is gone
  sendRateHz: 20               // movement updates per second (15 to 20)
};
