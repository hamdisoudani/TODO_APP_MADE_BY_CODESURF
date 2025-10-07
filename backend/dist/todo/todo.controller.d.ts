import { TodoService } from "./todo.service";
import { CreateTodoDto } from "./dto/create-todo.dto";
import { UpdateTodoDto } from "./dto/update-todo.dto";
import { TodoQueryDto } from "./dto/todo-query.dto";
import { Todo } from "./todo.entity";
export declare class TodoController {
    private todoService;
    constructor(todoService: TodoService);
    findAll(query: TodoQueryDto, req: any): Promise<Todo[]>;
    findOne(id: string, req: any): Promise<Todo>;
    create(createTodoDto: CreateTodoDto, req: any): Promise<Todo>;
    update(id: string, updateTodoDto: UpdateTodoDto, req: any): Promise<Todo>;
    remove(id: string, req: any): Promise<void>;
}
