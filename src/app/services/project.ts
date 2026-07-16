import { Injectable } from '@angular/core';
import { Project } from '../models/project';
import { Task } from '../models/task';

@Injectable({
    providedIn: 'root'
})
export class ProjectService {

    private projects: Project[] = [];

    constructor() {
        this.projects = this.loadProjects();
    }

    getProjects(): Project[] {
        return this.projects;
    }

    addProject(project: Project): void {
        this.projects.push(project);
        this.saveProjects();
    }

    deleteProject(projectId: number): void {
        this.projects = this.projects.filter(project => project.id !== projectId);
        this.saveProjects();
    }

    updateProject(updatedProject: Project): void {
        const index = this.projects.findIndex(project => project.id === updatedProject.id);

        if (index !== -1) {
            this.projects[index] = updatedProject;
            this.saveProjects();
        }
    }

    addTask(projectId: number, task: Task): void {
        const project = this.projects.find(project => project.id === projectId);

        if (project) {
            project.tasks.push(task);
            this.saveProjects();
        }
    }

    deleteTask(projectId: number, taskId: number): void {
        const project = this.projects.find(project => project.id === projectId);

        if (project) {
            project.tasks = project.tasks.filter(task => task.id !== taskId);
            this.saveProjects();
        }
    }

    completeTask(projectId: number, taskId: number): void {
        const project = this.projects.find(project => project.id === projectId);

        if (project) {
            const task = project.tasks.find(task => task.id === taskId);

            if (task) {
                task.status = 'concluída';
                this.saveProjects();
            }
        }
    }

    updateTask(projectId: number, updatedTask: Task): void {
        const project = this.projects.find(project => project.id === projectId);

        if (project) {
            const index = project.tasks.findIndex(task => task.id === updatedTask.id);

            if (index !== -1) {
                project.tasks[index] = updatedTask;
                this.saveProjects();
            }
        }
    }

     private saveProjects(): void {
        localStorage.setItem('projects', JSON.stringify(this.projects));
    }

    loadProjects(): Project[] {
        const saved = localStorage.getItem('projects');

        if (saved) {
            return JSON.parse(saved);
        }

        return [];
    }
}


