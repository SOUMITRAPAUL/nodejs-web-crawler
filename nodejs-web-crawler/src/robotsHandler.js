const robotsParser = require('robots-parser');
const axios = require('axios');

class RobotsHandler {
  constructor() {
    this.cache = new Map();
  }

  async getParser(url) {
    const domain = new URL(url).origin;
    if (!this.cache.has(domain)) {
      const robotsTxtUrl = `${domain}/robots.txt`;
      try {
        const res = await axios.get(robotsTxtUrl);
        const parser = robotsParser(robotsTxtUrl, res.data);
        this.cache.set(domain, parser);
      } catch {
        return null;
      }
    }
    return this.cache.get(domain);
  }

  async isAllowed(url) {
    const parser = await this.getParser(url);
    return parser ? parser.isAllowed(url, 'NodeCrawler') : true;
  }
}

module.exports = RobotsHandler;
