import { Task } from './task';

export class Project {
    constructor(
      public id: number,
      public name: string,
      public description: string,
      public tasks: Task[] = []
    ) {}  
}