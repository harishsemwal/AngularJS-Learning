import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-to-do-list-project',
  styleUrl: './to-do-list-project.scss',
  templateUrl: './to-do-list-project.html',
})
export class ToDoListProject {
  task = "";
  taskList: {id: number, task: string} [] = []

  addTask(){
    this.taskList.push({id: this.taskList.length+1, task: this.task});
    console.log(this.taskList);
  }

  delete(taskId: number){
    this.taskList = this.taskList.filter((item) => item.id != taskId);
  }
}
