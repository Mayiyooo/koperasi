import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePinjamanDto } from './dto/create-pinjaman.dto';
import { UpdatePinjamanDto } from './dto/update-pinjaman.dto';

@Injectable()
export class PinjamanService {
  constructor(private prisma: PrismaService) {}

  // === CREATE PINJAMAN ===
  create(data: CreatePinjamanDto) {
    return this.prisma.pinjaman.create({
      data,
    });
  }

  // === GET ALL (tanpa yang soft delete) ===
  findAll() {
    return this.prisma.pinjaman.findMany({
      where: { deleted_at: null },
      include: {
        anggota: true,
        jangkaWaktu: true,
        angsuran: true,
      },
    });
  }

  // === GET BY ID ===
  findOne(id: number) {
    return this.prisma.pinjaman.findUnique({
      where: { id },
      include: {
        anggota: true,
        jangkaWaktu: true,
        angsuran: true,
      },
    });
  }

  // === UPDATE ===
  update(id: number, data: UpdatePinjamanDto) {
    return this.prisma.pinjaman.update({
      where: { id },
      data,
    });
  }

  // === SOFT DELETE ===
  softDelete(id: number) {
    return this.prisma.pinjaman.update({
      where: { id },
      data: {
        deleted_at: new Date(),
      },
    });
  }
}
