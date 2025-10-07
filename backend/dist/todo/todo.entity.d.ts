import { User } from "../auth/user.entity";
export declare enum TodoStatus {
    TODO = "todo",
    IN_PROGRESS = "in-progress",
    DONE = "done"
}
export declare enum TodoPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high"
}
export declare class Todo {
    id: string;
    title: string;
    description: string;
    status: TodoStatus;
    priority: TodoPriority;
    dueDate: Date;
    user: User;
    createdAt: Date;
    updatedAt: Date;
}
