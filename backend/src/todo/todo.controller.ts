import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { TodoService } from "./todo.service";
import { CreateTodoDto } from "./dto/create-todo.dto";
import { UpdateTodoDto } from "./dto/update-todo.dto";
import { TodoQueryDto } from "./dto/todo-query.dto";
import { Todo } from "./todo.entity";
import { User } from "../auth/user.entity";

@Controller("todos")
@UseGuards(AuthGuard("jwt"))
export class TodoController {
  constructor(private todoService: TodoService) {}

  @Get()
  async findAll(@Query() query: TodoQueryDto, @Request() req): Promise<Todo[]> {
    return this.todoService.findAll(req.user, query);
  }

  @Get(":id")
  async findOne(@Param("id") id: string, @Request() req): Promise<Todo> {
    return this.todoService.findOne(id, req.user);
  }

  @Post()
  async create(
    @Body() createTodoDto: CreateTodoDto,
    @Request() req,
  ): Promise<Todo> {
    return this.todoService.create(createTodoDto, req.user);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateTodoDto: UpdateTodoDto,
    @Request() req,
  ): Promise<Todo> {
    return this.todoService.update(id, updateTodoDto, req.user);
  }

  @Delete(":id")
  async remove(@Param("id") id: string, @Request() req): Promise<void> {
    return this.todoService.remove(id, req.user);
  }
}
