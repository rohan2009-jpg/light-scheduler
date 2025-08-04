const axios = require('axios');
const schedule = require('node-schedule');
const moment = require('moment-timezone');

const BLYNK_TOKEN = 'US-CG0SPTpxDw6rLM9WaN3mNr2m073MR';
const BLYNK_URL = `https://blynk.cloud/external/api/update?token=${BLYNK_TOKEN}&v1=`;

// Utility function
function log(message) {
  console.log(`[${moment().format("HH:mm:ss")}] ${message}`);
}

// Turn ON at 6:00 PM Pakistan time
schedule.scheduleJob({ hour: 18, minute: 0, tz: 'Asia/Karachi' }, async () => {
  try {
    await axios.get(BLYNK_URL + '1');
    log('✅ Light turned ON');
  } catch (err) {
    log('❌ Failed to turn ON light');
  }
});

// Turn OFF at 11:00 PM Pakistan time
schedule.scheduleJob({ hour: 23, minute: 0, tz: 'Asia/Karachi' }, async () => {
  try {
    await axios.get(BLYNK_URL + '0');
    log('✅ Light turned OFF');
  } catch (err) {
    log('❌ Failed to turn OFF light');
  }
});

log('⏰ Scheduler is running...');
