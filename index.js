const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'gamerop-1P4A.aternos.me',
  port: 32588,
  username: 'SifatBot', // আপনার বটের ইউজারনেম (Cracked/Offline মোডের জন্য)
  // version: false, // প্রয়োজনে নির্দিষ্ট ভার্সন দিতে পারেন, যেমন: '1.21.4'
});

bot.on('login', () => {
  console.log('সার্ভারে লগইন সফল হয়েছে!');
});

bot.on('spawn', () => {
  console.log('বট ওয়ার্ল্ডে স্পন করেছে!');
});

bot.on('chat', (username, message) => {
  if (username === bot.username) return;
  console.log(`<${username}> ${message}`);
});

bot.on('kicked', (reason) => {
  console.log('সার্ভার থেকে কিক করা হয়েছে:', reason);
});

bot.on('error', (err) => {
  console.log('ত্রুটি (Error):', err);
});
