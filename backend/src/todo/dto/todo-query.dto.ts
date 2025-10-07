import { IsOptional, IsEnum, IsString } from "class-validator";
import { TodoStatus, TodoPriority } from "../todo.entity";

export class TodoQueryDto {
  @IsOptional()
  @IsString()
  search: string;

  @IsOptional()
  @IsEnum(TodoStatus)
  status: TodoStatus;

  @IsOptional()
  @IsEnum(TodoPriority)
  priority: TodoPriority;

  @IsOptional()
  @IsString()
  sort: string;
}
