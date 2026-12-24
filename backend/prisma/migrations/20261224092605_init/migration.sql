-- CreateEnum
CREATE TYPE "StatusSopir" AS ENUM ('TERSEDIA', 'MENGIRIM', 'NONAKTIF');

-- CreateEnum
CREATE TYPE "StatusPengiriman" AS ENUM ('TERJADWAL', 'DALAM_PERJALANAN', 'SELESAI', 'DIBATALKAN');

-- CreateEnum
CREATE TYPE "TipeMutasiStok" AS ENUM ('MASUK', 'KELUAR', 'PINJAM', 'KEMBALI', 'RUSAK');

-- CreateTable
CREATE TABLE "Admin" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'ADMIN',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DaerahKiriman" (
    "id" SERIAL NOT NULL,
    "groupName" TEXT NOT NULL,
    "subRegion" TEXT NOT NULL,
    "buyersCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DaerahKiriman_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pelanggan" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "telepon" TEXT NOT NULL,
    "alamat" TEXT NOT NULL,
    "galonDipinjam" INTEGER NOT NULL DEFAULT 0,
    "daerahId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pelanggan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sopir" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "telepon" TEXT NOT NULL,
    "noPolisi" TEXT NOT NULL,
    "status" "StatusSopir" NOT NULL DEFAULT 'TERSEDIA',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sopir_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StokGalon" (
    "id" SERIAL NOT NULL,
    "stokTersedia" INTEGER NOT NULL DEFAULT 0,
    "galonDipinjam" INTEGER NOT NULL DEFAULT 0,
    "galonRusak" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StokGalon_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RiwayatStokGalon" (
    "id" SERIAL NOT NULL,
    "tipe" "TipeMutasiStok" NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "keterangan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RiwayatStokGalon_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JadwalPengiriman" (
    "id" SERIAL NOT NULL,
    "pelangganId" INTEGER NOT NULL,
    "sopirId" INTEGER,
    "daerahId" INTEGER NOT NULL,
    "jumlahGalon" INTEGER NOT NULL,
    "tanggalKirim" TIMESTAMP(3) NOT NULL,
    "status" "StatusPengiriman" NOT NULL DEFAULT 'TERJADWAL',
    "catatan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JadwalPengiriman_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Penjualan" (
    "id" SERIAL NOT NULL,
    "pengirimanId" INTEGER,
    "pelangganId" INTEGER NOT NULL,
    "jumlahGalon" INTEGER NOT NULL,
    "hargaSatuan" INTEGER NOT NULL,
    "totalHarga" INTEGER NOT NULL,
    "metodePembayaran" TEXT NOT NULL DEFAULT 'TUNAI',
    "tanggalTransaksi" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Penjualan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Admin_username_key" ON "Admin"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");

-- CreateIndex
CREATE UNIQUE INDEX "DaerahKiriman_groupName_subRegion_key" ON "DaerahKiriman"("groupName", "subRegion");

-- CreateIndex
CREATE UNIQUE INDEX "Sopir_noPolisi_key" ON "Sopir"("noPolisi");

-- CreateIndex
CREATE UNIQUE INDEX "Penjualan_pengirimanId_key" ON "Penjualan"("pengirimanId");

-- AddForeignKey
ALTER TABLE "Pelanggan" ADD CONSTRAINT "Pelanggan_daerahId_fkey" FOREIGN KEY ("daerahId") REFERENCES "DaerahKiriman"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JadwalPengiriman" ADD CONSTRAINT "JadwalPengiriman_pelangganId_fkey" FOREIGN KEY ("pelangganId") REFERENCES "Pelanggan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JadwalPengiriman" ADD CONSTRAINT "JadwalPengiriman_sopirId_fkey" FOREIGN KEY ("sopirId") REFERENCES "Sopir"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JadwalPengiriman" ADD CONSTRAINT "JadwalPengiriman_daerahId_fkey" FOREIGN KEY ("daerahId") REFERENCES "DaerahKiriman"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penjualan" ADD CONSTRAINT "Penjualan_pengirimanId_fkey" FOREIGN KEY ("pengirimanId") REFERENCES "JadwalPengiriman"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penjualan" ADD CONSTRAINT "Penjualan_pelangganId_fkey" FOREIGN KEY ("pelangganId") REFERENCES "Pelanggan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
