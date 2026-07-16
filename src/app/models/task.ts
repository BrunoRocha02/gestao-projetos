export type TaskStatus = 'pendente' | 'em progresso' | 'concluída';

export class Task {
  constructor(
    public id: number,
    public title: string,
    public description: string,
    public dueDate: string,
    public status: TaskStatus
  ) {}
}