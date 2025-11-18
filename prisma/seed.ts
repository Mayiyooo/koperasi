import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 1. Tambah Jabatan
  const jabatan = await prisma.jabatan.upsert({
    where: { id: 1 },
    update: {},
    create: { nama: 'Anggota' },
  });

  // 2. Tambah Anggota
  const anggota = await prisma.anggota.upsert({
    where: { email: 'fauzan@example.com' },
    update: {},
    create: {
      id_jabatan: jabatan.id,
      nama: 'Fauzan',
      email: 'fauzan@example.com',
      password: '123456', // nanti bisa hash kalau mau
    },
  });

  // 3. Tambah Kategori Jangka Waktu
  await prisma.kategoriJangkaWaktu.upsert({
    where: { id: 1 },
    update: {},
    create: { nama: '1 Bulan' },
  });

  await prisma.kategoriJangkaWaktu.upsert({
    where: { id: 2 },
    update: {},
    create: { nama: '3 Bulan' },
  });

  await prisma.kategoriJangkaWaktu.upsert({
    where: { id: 3 },
    update: {},
    create: { nama: '6 Bulan' },
  });

  console.log('Seed data berhasil dibuat');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
