import cron from "cron";
import https from "https";
import dotenv from "dotenv";

dotenv.config();

const INTERVAL_MS = 50 * 1000;
let intervalId = null;

function pingApi() {
  if (!process.env.API_URL) {
    console.error("API_URL is not defined");
    return;
  }

  https
    .get(process.env.API_URL, (res) => {
      res.resume();
      if (res.statusCode === 200) console.log("GET request sent successfully");
      else console.log("GET request failed", res.statusCode);
    })
    .on("error", (e) => console.error("Error while sending request", e));
}

// Exécuté dès que tu appelles job.start()
const job = new cron.CronJob("* * * * * *", function () {
  if (intervalId) return;
  pingApi();
  intervalId = setInterval(pingApi, INTERVAL_MS);
});

export default job;