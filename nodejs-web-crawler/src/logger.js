const fs = require('fs');
const path = require('path');

class Logger {
  constructor() {
    this.logPath = path.join(__dirname, '..', 'logs', 'crawler.log');
    fs.mkdirSync(path.dirname(this.logPath), { recursive: true });
  }

  log(msg) {
    const line = `[INFO] ${new Date().toISOString()} - ${msg}`;
    console.log(line);
    fs.appendFileSync(this.logPath, line + '\n');
  }

  error(msg) {
    const line = `[ERROR] ${new Date().toISOString()} - ${msg}`;
    console.error(line);
    fs.appendFileSync(this.logPath, line + '\n');
  }
}

module.exports = Logger;
