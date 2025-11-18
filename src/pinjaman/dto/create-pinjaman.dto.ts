import { IsInt, IsString, IsDateString, IsNumber } from 'class-validator';

export class CreatePinjamanDto {
  @IsInt()
  id_anggota: number;

  @IsInt()
  id_jangka_waktu: number;

  @IsDateString()
  tanggal: string;

  @IsNumber()
  jumlah: number;

  @IsString()
  status: string;

  @IsDateString()
  tanggal_jatuh_tempo: string;
}
