import { TodoList } from "./todo.js";

const myTodoList = new TodoList();


myTodoList.addTask("Finish ES6 modules exercise");
myTodoList.addTask("Review Node.js fs module");
myTodoList.addTask("Push code to GitHub");

myTodoList.markComplete(1);
myTodoList.markComplete(3);


myTodoList.listTasks();