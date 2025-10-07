import { Repository } from "typeorm";
import { Todo } from "./todo.entity";
import { User } from "../auth/user.entity";
import { CreateTodoDto } from "./dto/create-todo.dto";
import { UpdateTodoDto } from "./dto/update-todo.dto";
import { TodoQueryDto } from "./dto/todo-query.dto";
export declare class TodoService {
    private todoRepository;
    constructor(todoRepository: Repository<Todo>);
    findAll(user: User, query: TodoQueryDto): Promise<Todo[]>;
    findOne(id: string, user: User): Promise<Todo>;
    create(createTodoDto: CreateTodoDto, user: User): Promise<Todo>;
    update(id: string, updateTodoDto: UpdateTodoDto, user: User): Promise<Todo>;
    remove(id: string, user: User): Promise<void>;
}
