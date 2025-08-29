const Bottleneck = require('bottleneck');

class RateLimiter {
  constructor() {
    this.limiters = new Map();
  }

  getLimiter(domain) {
    if (!this.limiters.has(domain)) {
      this.limiters.set(domain, new Bottleneck({ minTime: 500 })); // 2 req/sec
    }
    return this.limiters.get(domain);
  }

  async schedule(url, task) {
    const domain = new URL(url).hostname;
    const limiter = this.getLimiter(domain);
    return limiter.schedule(task);
  }
}

module.exports = RateLimiter;
