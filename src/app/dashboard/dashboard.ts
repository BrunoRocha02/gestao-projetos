import { Component, OnInit } from '@angular/core';
import { Project } from '../models/project';
import { ProjectService } from '../services/project';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {

  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    this.projects = this.projectService.loadProjects();
  }

  projects: Project[] = [];

  addProject(name: HTMLInputElement, description: HTMLInputElement) {
    
    const nameValue = name.value.trim();
    const descValue = description.value.trim();

    if (!nameValue || !descValue) {
      alert("Preencha todos os campos!");
      return;
    }

    const newProject: Project = {
      id: this.projects.length + 1,
      name: nameValue,
      description: descValue,
      tasks: []
    };

    this.projects.push(newProject);
    this.projectService.saveProjects(this.projects);

    name.value = '';
    description.value = '';
  }

  deleteProject(projectId: number) {
    this.projects = this.projects.filter(p => p.id !== projectId);
    this.projectService.saveProjects(this.projects);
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
      alert("Preencha todos os campos da tarefa!");
      return;
    }

    const newTask = {
      id: project.tasks.length + 1,
      title: titleValue,
      description: descValue,
      dueDate: dateValue,
      status: status.value
    };

    project.tasks.push(newTask);

    this.projectService.saveProjects(this.projects);

    title.value = '';
    description.value = '';
    date.value = '';
    status.value = 'pendente';
  }

  completeTask(task: any) {
    task.status = 'concluída';
    this.projectService.saveProjects(this.projects);
  }

  deleteTask(project: Project, taskId: number) {
    project.tasks = project.tasks.filter(t => t.id !== taskId);
    this.projectService.saveProjects(this.projects);
  }
}



