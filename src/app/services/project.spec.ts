import { TestBed } from '@angular/core/testing';

import { ProjectService } from './project';
import { Project } from '../models/project';
import { Task } from '../models/task';

describe('ProjectService', () => {
  let service: ProjectService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    localStorage.clear();
    service = TestBed.inject(ProjectService);
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  it('deve adicionar um projeto', () => {
    const project = new Project(
      1,
      'Website',
      'Criar website'
    );

    service.addProject(project);

    expect(service.getProjects().length).toBe(1);
    expect(service.getProjects()[0].name).toBe('Website');
  });

  it('deve eliminar um projeto', () => {
    const project = new Project(
      1,
      'Website',
      'Criar website'
    );

    service.addProject(project);
    service.deleteProject(1);

    expect(service.getProjects().length).toBe(0);
  });

  it('deve atualizar um projeto', () => {
    const project = new Project(
      1,
      'Nome Antigo',
      'Descrição Antiga'
    );

    service.addProject(project);
    project.name = 'Novo Nome';
    service.updateProject(project);

    expect(service.getProjects()[0].name).toBe('Novo Nome');
  });

  it('deve adicionar uma tarefa a um projeto', () => {
    const project = new Project(
      1,
      'Website',
      'Criar website'
    );

    service.addProject(project);

    const task = new Task(
      1,
      'Página Inicial',
      'Criar a página inicial',
      '01-12-2026',
      'pendente'
    );

    service.addTask(1, task);

    expect(service.getProjects()[0].tasks.length).toBe(1);
  });

  it('deve marcar uma tarefa como concluída', () => {
    const project = new Project(
      1,
      'Website',
      'Criar website'
    );

    const task = new Task(
      1,
      'Página Inicial',
      'Criar a página inicial',
      '01-12-2026',
      'pendente'
    );

    project.tasks.push(task);

    service.addProject(project);
    service.completeTask(1, 1);

    expect(service.getProjects()[0].tasks[0].status).toBe('concluída');
  });

  it('deve guardar os projetos no localStorage', () => {
    const project = new Project(
      1,
      'Website',
      'Criar website'
    );

    service.addProject(project);

    const saved = JSON.parse(localStorage.getItem('projects')!);

    expect(saved.length).toBe(1);
    expect(saved[0].name).toBe('Website');
  });
});
