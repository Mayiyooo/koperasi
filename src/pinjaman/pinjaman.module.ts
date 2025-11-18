import { Module } from '@nestjs/common';
import { PinjamanService } from './pinjaman.service';
import { PinjamanController } from './pinjaman.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [PinjamanController],
  providers: [PinjamanService, PrismaService],
})
export class PinjamanModule {}
