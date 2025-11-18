import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { PinjamanService } from './pinjaman.service';
import { CreatePinjamanDto } from './dto/create-pinjaman.dto';
import { UpdatePinjamanDto } from './dto/update-pinjaman.dto';

@Controller('pinjaman')
export class PinjamanController {
  constructor(private readonly pinjamanService: PinjamanService) {}

  @Post()
  create(@Body() dto: CreatePinjamanDto) {
    return this.pinjamanService.create(dto);
  }

  @Get()
  findAll() {
    return this.pinjamanService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pinjamanService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePinjamanDto) {
    return this.pinjamanService.update(+id, dto);
  }

  @Delete(':id')
  softDelete(@Param('id') id: string) {
    return this.pinjamanService.softDelete(+id);
  }
}
