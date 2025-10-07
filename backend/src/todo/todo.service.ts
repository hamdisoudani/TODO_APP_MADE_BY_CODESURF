import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, Like, FindOptionsWhere, Between } from "typeorm";
import { Todo, TodoStatus, TodoPriority } from "./todo.entity";
import { User } from "../auth/user.entity";
import { CreateTodoDto } from "./dto/create-todo.dto";
import { UpdateTodoDto } from "./dto/update-todo.dto";
import { TodoQueryDto } from "./dto/todo-query.dto";

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private todoRepository: Repository<Todo>,
  ) {}

  async findAll(user: User, query: TodoQueryDto): Promise<Todo[]> {
    const { search, status, priority, sort } = query;

    const where: FindOptionsWhere<Todo> = { user: { id: user.id } };

    // Apply search filter
    if (search) {
      where.title = Like(`%${search}%`);
    }

    // Apply status filter
    if (status) {
      where.status = status;
    }

    // Apply priority filter
    if (priority) {
      where.priority = priority;
    }

    // Apply sorting
    const order: any = {};
    if (sort) {
      switch (sort) {
        case "dueDate":
          order.dueDate = "ASC";
          break;
        case "createdAt":
          order.createdAt = "DESC";
          break;
        case "priority":
          order.priority = "DESC";
          break;
        default:
          order.createdAt = "DESC";
      }
    } else {
      order.createdAt = "DESC";
    }

    return this.todoRepository.find({
      where,
      order,
    });
  }

  async findOne(id: string, user: User): Promise<Todo> {
    const todo = await this.todoRepository.findOne({
      where: { id, user: { id: user.id } },
    });

    if (!todo) {
      throw new NotFoundException("Todo not found");
    }

    return todo;
  }

  async create(createTodoDto: CreateTodoDto, user: User): Promise<Todo> {
    const todo = this.todoRepository.create({
      ...createTodoDto,
      user,
    });

    return this.todoRepository.save(todo);
  }

  async update(
    id: string,
    updateTodoDto: UpdateTodoDto,
    user: User,
  ): Promise<Todo> {
    const todo = await this.findOne(id, user);

    Object.assign(todo, updateTodoDto);
    return this.todoRepository.save(todo);
  }

  async remove(id: string, user: User): Promise<void> {
    const todo = await this.findOne(id, user);
    await this.todoRepository.remove(todo);
  }
}
