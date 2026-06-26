import { Service } from '@angular/core';
import { Project } from '../models/project';

@Service()
export class ProjectService {

    saveProjects(projects: Project[]) {
        localStorage.setItem('projects', JSON.stringify(projects));
    }

    loadProjects(): Project[] {
        const saved = localStorage.getItem('projects');

        if (saved) {
            return JSON.parse(saved);
        }

        return [];
    }

}

