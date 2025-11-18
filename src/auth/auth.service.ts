import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService
  ) {}

  async register(dto: RegisterDto) {
    const { nama, email, password, id_jabatan, alamat, no_hp } = dto;

    const existing = await this.prisma.anggota.findUnique({ where: { email } });
    if (existing) throw new BadRequestException('Email sudah terdaftar');

    const hashed = await bcrypt.hash(password, 10);

    const user = await this.prisma.anggota.create({
      data: {
        nama,
        email,
        password: hashed,
        id_jabatan,
        alamat,
        no_hp,
      },
    });

    return { message: 'Register berhasil', user };
  }

  async login(dto: LoginDto) {
    const { email, password } = dto;

    const user = await this.prisma.anggota.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Email tidak ditemukan');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException('Password salah');

    const token = this.jwt.sign({
      sub: user.id,
      email: user.email,
      role: user.id_jabatan,
    });

    return { 
      message: 'Login berhasil',
      token,
      user: {
        id: user.id,
        nama: user.nama,
        email: user.email,
      }
    };
  }
}
