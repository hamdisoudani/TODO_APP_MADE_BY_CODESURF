import { TodoStatus, TodoPriority } from "../todo.entity";
export declare class TodoQueryDto {
    search: string;
    status: TodoStatus;
    priority: TodoPriority;
    sort: string;
}
