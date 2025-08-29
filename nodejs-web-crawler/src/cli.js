const { Command } = require('commander');
const CrawlerManager = require('./crawlerManager');

class CLI {
  parseArguments() {
    const program = new Command();
    program
      .command('start <url>')
      .description('Start crawling the given URL')
      .action((url) => {
        const manager = new CrawlerManager();
        manager.startCrawling([url]);
      });

    program.parse(process.argv);
  }
}

module.exports = CLI;
