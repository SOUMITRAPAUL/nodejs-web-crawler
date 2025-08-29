const Queue = require('./queue');
const RateLimiter = require('./rateLimiter');
const Extractor = require('./extractor');
const Storage = require('./storage');
const RobotsHandler = require('./robotsHandler');
const Logger = require('./logger');
const axios = require('axios');

class CrawlerManager {
  constructor() {
    this.queue = new Queue(5);
    this.rateLimiter = new RateLimiter();
    this.extractor = new Extractor();
    this.storage = new Storage();
    this.robots = new RobotsHandler();
    this.logger = new Logger();
  }

  async startCrawling(urls) {
    for (const url of urls) {
      this.queue.addTask(() => this.handleURL(url));
    }
    this.queue.processTasks();
  }

  async handleURL(url) {
    try {
      const allowed = await this.robots.isAllowed(url);
      if (!allowed) return this.logger.log(`Blocked by robots.txt: ${url}`);

      await this.rateLimiter.schedule(url, async () => {
        const res = await axios.get(url);
        const data = this.extractor.extractData(res.data, url);
        this.storage.save(data);
        this.logger.log(`Crawled: ${url}`);
      });
    } catch (err) {
      this.logger.error(`Failed: ${url} - ${err.message}`);
    }
  }
}

module.exports = CrawlerManager;
