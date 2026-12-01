import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';
import { SupabaseService } from './supabase.service.js';
import { R2Service } from './r2.service.js';

@Global()
@Module({
  providers: [PrismaService, SupabaseService, R2Service],
  exports: [PrismaService, SupabaseService, R2Service],
})
export class SharedModule {}
