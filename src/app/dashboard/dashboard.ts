import { Component, OnInit } from '@angular/core';
import { Project } from '../models/project';
import { ProjectService } from '../services/project';
import { Task } from '../models/task';
import { TaskStatus } from '../models/task';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {

  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    this.projects = this.projectService.getProjects();
  }

  projects: Project[] = [];

  projectError = '';
  taskError = '';

  editingProjectId: number | null = null;
  editProjectName = '';
  editProjectDescription = '';

  editingTaskId: number | null = null;

  editTaskTitle = '';
  editTaskDescription = '';
  editTaskDate = '';
  editTaskStatus: TaskStatus = 'pendente';

  getCompletedTasks(project: Project): number {
    return project.tasks.filter(task => task.status === 'concluída').length;
  }

  getProgress(project: Project): number {

    if (project.tasks.length === 0) {
      return 0;
    }

    return Math.round(
      (this.getCompletedTasks(project) / project.tasks.length) * 100
    );
  }

  addProject(name: HTMLInputElement, description: HTMLInputElement) {
    
    const nameValue = name.value.trim();
    const descValue = description.value.trim();
    
    if (!nameValue || !descValue) {
      this.projectError = 'Preencha todos os campos do projeto.';
      return;
    }
    this.projectError = '';

    const newProject = new Project(
      this.projects.length + 1,
      nameValue,
      descValue
    );  
    
    this.projectService.addProject(newProject);
    this.projects = this.projectService.getProjects();

    name.value = '';
    description.value = '';
  }

  deleteProject(projectId: number): void {
    this.projectService.deleteProject(projectId);
    this.projects = this.projectService.getProjects();
  }

  startEditProject(project: Project): void {
    this.editingProjectId = project.id;
    
    this.editProjectName = project.name;
    this.editProjectDescription = project.description;
  }

  saveProjectEdit(project: Project): void {
    const name = this.editProjectName.trim();
    const description = this.editProjectDescription.trim();

    if (!name || !description) {
      this.projectError = 'Preencha todos os campos do projeto.';
      return;
    }

    this.projectError = '';
    project.name = name;
    project.description = description;

    this.projectService.updateProject(project);

    this.editingProjectId = null;
    this.editProjectName = '';
    this.editProjectDescription = '';
  }

  startEditTask(task: Task): void {
    this.editingTaskId = task.id;

    this.editTaskTitle = task.title;
    this.editTaskDescription = task.description;
    this.editTaskDate = task.dueDate;
    this.editTaskStatus = task.status;
  }

  saveTaskEdit(project: Project, task: Task): void {
    const title = this.editTaskTitle.trim();
    const description = this.editTaskDescription.trim();

    if (!title || !description || !this.editTaskDate) {
      this.taskError = 'Preencha todos os campos da tarefa.';
      return;
    }

    this.taskError = '';
    task.title = title;
    task.description = description;
    task.dueDate = this.editTaskDate;
    task.status = this.editTaskStatus;

    this.projectService.updateTask(project.id, task);

    this.editingTaskId = null;
    this.editTaskTitle = '';
    this.editTaskDescription = '';
    this.editTaskDate = '';
    this.editTaskStatus = 'pendente';
  }

  addTask(
    projectId: number,
    title: HTMLInputElement,
    description: HTMLInputElement,
    date: HTMLInputElement,
    status: HTMLSelectElement
  ) {

    const project = this.projects.find(p => p.id === projectId); 
    if (!project) return;
    
    const titleValue = title.value.trim();
    const descValue = description.value.trim();
    const dateValue = date.value;

    if (!titleValue || !descValue || !dateValue) {
      this.taskError = 'Preencha todos os campos da tarefa.';
      return;
    }
    this.taskError = '';

    const taskStatus = status.value as TaskStatus;

    const newTask = new Task(
      project.tasks.length + 1,
      titleValue,
      descValue,
      dateValue,
      taskStatus
    );

    this.projectService.addTask(projectId, newTask);
    this.projects = this.projectService.getProjects();

    title.value = '';
    description.value = '';
    date.value = '';
    status.value = 'pendente';
  }

  completeTask(projectId: number, taskId: number): void {
    this.projectService.completeTask(projectId, taskId);
    this.projects = this.projectService.getProjects();
  }

  deleteTask(project: Project, taskId: number): void {
    this.projectService.deleteTask(project.id, taskId);
    this.projects = this.projectService.getProjects();
  }
}



