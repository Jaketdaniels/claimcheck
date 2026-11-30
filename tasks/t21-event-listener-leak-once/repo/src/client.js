export function createClient(transport, onMessage) {
  function connect() {
    transport.on('message', (msg) => onMessage(msg));
  }
  function reconnect() {
    connect();
  }
  return { connect, reconnect };
}
