"use client";
import React from 'react';
import styles from '../barang.module.css';
import useSWR from 'swr';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatRupiah } from '@/lib/scripts';
import { Icon, Link, Pencil, Trash } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { api_barang } from '@/lib/strings';

// import Image from 'next/image';

// buat interface untuk data barang
interface ModelBarang {
    id: number;
    code: string;
    nama: string;
    harga: number;
    satuan: string;
}

// buat variable fetcher
const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function ViewBarangPage() {
    // const nama = "TEKNOKRAT";
    // const motto = "SANG JUARA";

    // return (
    //     <p>View Barang {`${nama} ${motto}`} TERBAIK ASEAN</p>
    // )

    // definisi SWR
    const { data, error, isLoading, mutate } = useSWR(
        api_barang,
        fetcher
    );

    // buat fungsi untuk hapus data
    const deleteData = async (id: number) => {
        try {
            const response = await axios.delete(`${api_barang}/${id}`);
            // jika success == true
            if (response.data.success) {
                toast(response.data.message)
            } else {
                toast.error(response.data.message);
            }

        }
        finally {
            // refresh data otomatis
            mutate(data)
        }


    };
    // jika terjadi error (pengambilan data API)
    // if (error) {
    //     return <div> gagal mengambil data !</div>
    // }

    // proses tunggu pengambilan data API
    // if (isLoading) {
    //     return <div> Mohon Tunggu</div>
    // }

    return (
        <section className={styles.page}>
            <title>Tampil Data Barang</title>
            {/* tombol / nvigasi */}
            <nav className='mb-4 flex sm:justify-end md:justify-start justify-center'>
                <Link href='barang/add' className='sm:bg-cyan-600 bg-rose-700 px-8 py-2 text-white rounded-full'>Tambah Data</Link>
            </nav>

            {/* tabel barang */}
            <article>
                {/* <table>
                    <tr>
                        <th>Aksi</th>
                        <th>Kode</th>
                        <th>Nama</th>
                        <th>Harga</th>
                        <th>Satuan</th>
                    </tr>
                 */}
                {error ? <div> gagal mengambil data !</div> :
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[5%] text-center">Aksi</TableHead>
                                <TableHead className='w-[10%] text-center'>Kode</TableHead>
                                <TableHead className='w-[65%] text-center'>Nama</TableHead>
                                <TableHead className="w-[10%] text-center">Harga</TableHead>
                                <TableHead className='w-[10%] text-center'>Satuan</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>

                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">Mohon Tunggu</TableCell>
                                </TableRow>
                            ) : (
                                data &&
                                data.barang.map((item: ModelBarang) => (
                                    // <div key={item.id}>
                                    //     <p>{item.nama}</p>
                                    // </div>
                                    // <tr key={item.id}>
                                    //     <td>-</td>
                                    //     <td>{item.kode}</td>
                                    //     <td>{item.nama}</td>
                                    //     <td>{item.harga}</td>
                                    //     <td>{item.satuan}</td>
                                    // </tr>
                                    <TableRow key={item.id}>
                                        <TableCell className="text-center">
                                            {/* tombol ubah  */}
                                            <button className={styles.btn_edit}>
                                                <Pencil size={24} color='black' />
                                            </button>

                                            <AlertDialog>
                                                <AlertDialogTrigger className={styles.btn_delete}>
                                                    {/* tombol hapus */}
                                                    <Trash size={24} color='white' />
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>
                                                            Konfirmasi Hapus Data Barang
                                                        </AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            Data barang : {'(${item.code}) ${item.nama}'} Ingin dihapus???
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Tidak</AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => deleteData(item.id)}>Ya</AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>

                                        </TableCell>
                                        <TableCell className="text-center">-</TableCell>
                                        <TableCell className="text-center">{item.code}</TableCell>
                                        <TableCell>{item.nama}</TableCell>
                                        <TableCell className="text-right">{formatRupiah(item.harga)}</TableCell>
                                        <TableCell className="text-center">{item.satuan}</TableCell>
                                    </TableRow>
                                ))
                            )
                            }
                        </TableBody>
                    </Table>
                }

                {/* </table> */}
            </article>
        </section>
    )
}