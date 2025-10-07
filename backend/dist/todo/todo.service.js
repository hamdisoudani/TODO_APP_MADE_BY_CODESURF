"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const todo_entity_1 = require("./todo.entity");
let TodoService = class TodoService {
    constructor(todoRepository) {
        this.todoRepository = todoRepository;
    }
    async findAll(user, query) {
        const { search, status, priority, sort } = query;
        const where = { user: { id: user.id } };
        if (search) {
            where.title = (0, typeorm_2.Like)(`%${search}%`);
        }
        if (status) {
            where.status = status;
        }
        if (priority) {
            where.priority = priority;
        }
        const order = {};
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
        }
        else {
            order.createdAt = "DESC";
        }
        return this.todoRepository.find({
            where,
            order,
        });
    }
    async findOne(id, user) {
        const todo = await this.todoRepository.findOne({
            where: { id, user: { id: user.id } },
        });
        if (!todo) {
            throw new common_1.NotFoundException("Todo not found");
        }
        return todo;
    }
    async create(createTodoDto, user) {
        const todo = this.todoRepository.create({
            ...createTodoDto,
            user,
        });
        return this.todoRepository.save(todo);
    }
    async update(id, updateTodoDto, user) {
        const todo = await this.findOne(id, user);
        Object.assign(todo, updateTodoDto);
        return this.todoRepository.save(todo);
    }
    async remove(id, user) {
        const todo = await this.findOne(id, user);
        await this.todoRepository.remove(todo);
    }
};
exports.TodoService = TodoService;
exports.TodoService = TodoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(todo_entity_1.Todo)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TodoService);
//# sourceMappingURL=todo.service.js.map