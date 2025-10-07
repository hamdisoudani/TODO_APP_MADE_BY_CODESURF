import { IsNotEmpty, IsOptional, IsEnum } from "class-validator";
import { TodoStatus, TodoPriority } from "../todo.entity";

export class CreateTodoDto {
  @IsNotEmpty()
  title: string;

  @IsOptional()
  description: string;

  @IsOptional()
  @IsEnum(TodoStatus)
  status: TodoStatus;

  @IsOptional()
  @IsEnum(TodoPriority)
  priority: TodoPriority;

  @IsOptional()
  dueDate: Date;
}
