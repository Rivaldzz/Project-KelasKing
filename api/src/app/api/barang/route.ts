
import { PrismaClient } from "@/generated/prisma";
import { NextRequest, NextResponse } from "next/server";

//buat variabel prisma (PrismaClient)
const prisma = new PrismaClient();

// buat fungsi GET (ambil data)
// export async function GET() {
//     //return new Response("Test")
//     return new NextResponse(JSON.stringify({
//         messagge:"Test API",
//         success: true
//     }))
// }


export const GET = async() =>{
    // return new NextResponse(JSON.stringify({
    //     messagge:"Test API",
    //      success: true
    // }))

    //buat variabel untuk menanpilkan data barang
    const barang = await prisma.tb_barang.findMany({
        orderBy: {
            code: "asc"
        }
    });

    //tampilkan hasil data barang
    return NextResponse.json({
        barang : barang
    })
};



//Buat service POST (simpan data)
export const POST = async (request: NextRequest) => {
    //simpan data
    const data = await request.json()

    //cek apakah kode barang sudah ada
    const check = await prisma.tb_barang.findFirst({
        where: {
            code: data.code
        },
        select: {
            code: true
        }
    })

    //jika kode barang ditemukan
    if(check){
        //tampilkan respon
        return NextResponse.json({
        message: "Data barang gagal disimpan! Kode barang sudah ada",
        success: false
    })

    }

    //jika kode barang tidak ditemukan
    // else {
        //simpan data sesuai request
        await prisma.tb_barang.create({
            data: {
                code:data.code,
                nama: data.nama,
                harga: data.harga,
                satuan: data.satuan
            }
        })
    
        //tampilkan respon
        return NextResponse.json({
            message: "Data barang berhasil disimpan",
            success: true
        })
    // }

}