class Queue {
  constructor(maxConcurrency) {
    this.maxConcurrency = maxConcurrency;
    this.tasks = [];
    this.active = 0;
  }

  addTask(task) {
    this.tasks.push(task);
  }

  async processTasks() {
    while (this.tasks.length && this.active < this.maxConcurrency) {
      const task = this.tasks.shift();
      this.active++;
      task().finally(() => {
        this.active--;
        this.processTasks();
      });
    }
  }
}

module.exports = Queue;