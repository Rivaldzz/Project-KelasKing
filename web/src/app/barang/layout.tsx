import Image from 'next/image';
import styles from './barang.module.css'
import React from 'react'

export default function BarangLayout( {
  children,
}: Readonly<{
  children: React.ReactNode;
}>
) {
  return (
    <div>
    {/* <div>Barang</div>    */}
    {/* <header className={styles.header}>
        <Image src={"/images/UT.png"} alt="logo ut" width={60} height={86} priority/>
        {/* Masukkan Teks */}
    {/* </header> */}
    <div>{children}</div>
      {/* <footer className={styles.footer}>
        Copyringht &copy; 2077 Windows Pause Update
      </footer> */}
    </div>
  )
}
