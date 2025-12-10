import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server"
import { NextRequest } from "next/server"

//buat variabel prisma (PrismaClient)
const prisma = new PrismaClient();
//buat service delete (hapus data)
export const DELETE = async (request: NextRequest,
    { params }: { params: { slug: string } }) => {
    // return NextResponse.json({
    //     slug: params.slug
    // })

    // cek apakah data barang ditemukan
    const check = await prisma.tb_barang.findUnique({
        where: {
            id: Number(params.slug)
        }
    })

    // jika data barang tidak ditemukan
    if (!check) {
        return NextResponse.json({
            message: "Data barang tidak ditemukan! (kode tidak ada!)",
            success: false
        })
    }

    //jika data barang ditemukan
    await prisma.tb_barang.delete({
        where: {
            id: Number(params.slug)
        }
    })
    //tampilkan respon
    return NextResponse.json({
        message: "Data barang berhasil dihapus!",
        success: true
    })
    
}
//buat service PUT (update data)
export const PUT = async (request: NextRequest,
    { params }: { params: { slug: string } }) => {
    const id = params.slug

    // deklarasi data
    const data = await request.json();

    //cek apakah sudah ada atau belum
    const check = await prisma.tb_barang.findFirst({
        where: {
            id: {
                not: Number(id)
            },
            code: data.code
        },
        select: {
            id: true
        }
    })

    // jika data ditemukan
    if (check) {
        return NextResponse.json({
            message: "Data barang gagal diubah, kode barang tidak ditemukan",
            succes: false
        })
    }
    //jika data tidak ditemukan
        await prisma.tb_barang.update({
        where: {
            id: Number(id)
        },
        data: {
            code: data.code,
            nama: data.nama,
            harga: data.harga,
            satuan: data.satuan
        },
    })
    return NextResponse.json({
        message: "Data berhasil diubah",
        succes: true
    })
}

// buat service GET (detail data)
export const GET = async (
  request: NextRequest,
  { params }: { params: { slug: string } }
) => {
  // tampilkan data barang berdasarkan id
  const data = await prisma.tb_barang.findUnique({
    where: {
      id: Number(params.slug),
    },
  });

  // jika data barang tidak ditemukan
  if (!data) {
    // tampilkan respon
    return NextResponse.json({
      message: "Data Barang Tidak Ditemukan !",
      success: false,
    }, {
      status: 404,
    });
  }

  // jika data barang ditemukan
  // tampilkan response
  return NextResponse.json({
    barang: data,
  });
};
