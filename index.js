// ===============================
//      4K BOT — KEVIN SERNA ESCOBAR
//     INDEX.JS ULTRA PRO 🔥
// ===============================

import makeWASocket, { useMultiFileAuthState, fetchLatestBaileysVersion } from "@whiskeysockets/baileys";
import qrcodeTerminal from "qrcode-terminal";
import QRCode from "qrcode";
import fs from "fs";
import readline from "readline";

// ===============================
//  SISTEMA DE INPUT
// ===============================
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const input = (text) => new Promise(res => rl.question(text, res));

// ===============================
//  PORTADA EPIC 3D FUEGO 🔥
// ===============================
function portadaEpic() {
    console.clear();
    console.log(`
███████╗██╗  ██╗    ██████╗  ██████╗ ████████╗
██╔════╝██║  ██║    ██╔══██╗██╔═══██╗╚══██╔══╝
█████╗  ███████║    ██████╔╝██║   ██║   ██║   
██╔══╝  ██╔══██║    ██╔══██╗██║   ██║   ██║   
███████╗██║  ██║    ██║  ██║╚██████╔╝   ██║   
╚══════╝╚═╝  ╚═╝    ╚═╝  ╚═╝ ╚═════╝    ╚═╝   

 ██████╗  ██████╗ ████████╗
██╔═══██╗██╔═══██╗╚══██╔══╝
██║   ██║██║   ██║   ██║   
██║   ██║██║   ██║   ██║   
╚██████╔╝╚██████╔╝   ██║   
 ╚═════╝  ╚═════╝    ╚═╝   
        🔥 3D FIRE EDITION 🔥

       ✨ CREADO POR: KEVIN SERNA ESCOBAR ✨
    `);
}

// ===============================
//  INICIO BOT
// ===============================
async function startBot(mode = "pairing") {
    const { state, saveCreds } = await useMultiFileAuthState("./auth");

    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        auth: state,
        version
    });

    // ===============================
    //  MODO QR 🔥
    // ===============================
    if (mode === "qr") {
        sock.ev.on("connection.update", async (update) => {
            const { qr } = update;

            if (qr) {
                console.clear();
                console.log("📲 *ESCANEA ESTE QR PARA INICIAR SESIÓN*\n");

                // QR en terminal
                qrcodeTerminal.generate(qr, { small: true });

                // QR como imagen PNG
                await QRCode.toFile("qr.png", qr, { width: 450 });
                console.log("\n🖼️ *QR guardado como qr.png* (Ábrelo desde tus archivos)");
            }
        });
    }

    // ===============================
    //  MODO PAIRING (CÓDIGO) 🔥
    // ===============================
    if (mode === "pairing") {
        console.log("📱 Ingresa tu número (sin +):");
        const number = await input("> ");

        const code = await sock.requestPairingCode(number);
        console.log(`\n🔗 Tu código de vinculación es:\n👉 ${code}\n`);
    }

    sock.ev.on("creds.update", saveCreds);
}

// ===============================
//   MENÚ PRINCIPAL
// ===============================
(async () => {
    portadaEpic();

    console.log("======== 4K BOT — MENÚ PRINCIPAL ========\n");
    console.log("[1] Iniciar con QR 🔥");
    console.log("[2] Iniciar con Pairing Code 🔗\n");

    const opcion = await input("Selecciona una opción: ");

    if (opcion === "1") startBot("qr");
    else if (opcion === "2") startBot("pairing");
    else console.log("❌ Opción inválida");
})();
