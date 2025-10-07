import { CreateTodoDto } from "./create-todo.dto";
declare const UpdateTodoDto_base: import("@nestjs/mapped-types").MappedType<import("@nestjs/mapped-types/dist/types/remove-fields-with-type.type").RemoveFieldsWithType<Partial<CreateTodoDto>, Function>>;
export declare class UpdateTodoDto extends UpdateTodoDto_base {
}
export {};
