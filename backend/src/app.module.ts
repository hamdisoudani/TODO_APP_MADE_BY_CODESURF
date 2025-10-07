import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./database/database.module";
import { RedisModule } from "./database/redis.module";
import { AuthModule } from "./auth/auth.module";
import { TodoModule } from "./todo/todo.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    RedisModule,
    AuthModule,
    TodoModule,
  ],
})
export class AppModule {}
