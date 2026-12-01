import { Module } from '@nestjs/common';
import { MembersService } from './members.service.js';
import { MembersController } from './members.controller.js';
import { R2Service } from '../shared/r2.service.js';

@Module({
  controllers: [MembersController],
  providers: [MembersService, R2Service],
})
export class MembersModule {}
