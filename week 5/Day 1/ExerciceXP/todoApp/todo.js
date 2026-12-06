
export class TodoList {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  addTask(title) {
    const task = {
      id: this.nextId++,
      title: title.trim(),
      completed: false,
    };
    this.tasks.push(task);
    return task;
  }

  markComplete(taskId) {
    const task = this.tasks.find((item) => item.id === taskId);
    if (!task) {
      console.log(`Task with ID ${taskId} not found.`);
      return false;
    }
    task.completed = true;
    return true;
  }

  listTasks() {
    console.log("All Tasks:");
    if (this.tasks.length === 0) {
      console.log("  (No tasks yet)");
      return;
    }

    for (const task of this.tasks) {
      const status = task.completed ? "[x]" : "[ ]";
      console.log(`  ${status} #${task.id}: ${task.title}`);
    }
  }
}