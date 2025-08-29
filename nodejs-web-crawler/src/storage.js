const fs = require('fs-extra');
const path = require('path');

class Storage {
  constructor() {
    fs.ensureDirSync('./data');
  }

  save(result) {
    const filename = path.join('data', encodeURIComponent(result.url) + '.json');
    fs.writeJsonSync(filename, result, { spaces: 2 });
  }
}

module.exports = Storage;
