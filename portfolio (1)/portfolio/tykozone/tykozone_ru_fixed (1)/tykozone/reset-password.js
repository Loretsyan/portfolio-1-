// Օգտագործում՝ node reset-password.js էլ.փոստ նոր_գաղտնաբառ
// Եթե հաշիվը չկա, ստեղծում է այն։
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [,, emailArg, pw] = process.argv;
if (!emailArg || !pw || pw.length < 6) { console.log('Գրիր՝ node reset-password.js քո@փոստը.com նոր_գաղտնաբառ (առնվազն 6 նիշ)'); process.exit(1); }
const email = emailArg.trim().toLowerCase();
const file = path.join(__dirname, 'data', 'users.json');
let users = {}; try { users = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {}
const salt = crypto.randomBytes(16).toString('hex');
const hash = crypto.scryptSync(pw, salt, 64).toString('hex');
const old = users[email] || {};
users[email] = { name: old.name || email.split('@')[0], addresses: old.addresses || [], createdAt: old.createdAt || new Date().toISOString(), salt, hash };
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(users, null, 2));
console.log('Պատրաստ է՝ ' + email + ' հաշվի գաղտնաբառը դրվեց։ Հիմա Sign in արա։');
