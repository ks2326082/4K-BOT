export default {
  name: "c341",
  description: "Auto command c341",
  exec: async ({ sock, m, jid, args, sendText }) => {
    await sendText(sock, jid, "Respuesta automática c341")
  }
}
