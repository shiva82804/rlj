import { Module } from '@nestjs/common';
import { UsersController } from './controller/users/users.controller.js';
import { UsersService } from './services/users/users.service.js';

@Module({
  controllers: [UsersController],
  providers: [UsersService]
})
export class UsersModule {}
