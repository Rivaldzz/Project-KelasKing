-- CreateEnum
CREATE TYPE "public"."Satuan" AS ENUM ('Unit', 'Pcs', 'Kg');

-- CreateTable
CREATE TABLE "public"."tb_barang" (
    "id" SERIAL NOT NULL,
    "code" VARCHAR(15) NOT NULL,
    "nama" VARCHAR(50) NOT NULL,
    "harga" INTEGER NOT NULL,
    "satuan" "public"."Satuan" NOT NULL,

    CONSTRAINT "tb_barang_pkey" PRIMARY KEY ("id")
);
