const fetch = require("node-fetch");

const BOT_TOKEN = "حط_التوكن_الكامل_الجديد";
const CHAT_ID = "7914358345";

let alerted = false;

async function checkAppointments() {
  try {
    const response = await fetch("https://appointment.bmeia.gv.at/");
    const text = await response.text();

    const noAppointments = text.includes("لا توجد حاليا مواعيد متاحة");

    if (!noAppointments && !alerted) {
      alerted = true;

      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: "🚨 ظهر موعد للنمسا 🇦🇹🔥"
        })
      });

      console.log("Appointment found!");
    }

    if (noAppointments) {
      alerted = false;
      console.log("No appointments.");
    }

  } catch (err) {
    console.log("Error:", err.message);
  }
}

setInterval(checkAppointments, 10000);
console.log("Bot running...");
