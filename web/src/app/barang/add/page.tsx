"use client"
import { ChevronsUpDown, Check, ChevronDown, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import React, { useState } from 'react'
import styles from '../barang.module.css';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { api_barang, btn_batal, btn_simpan } from "@/lib/strings"
import { filterHarga, filterHargaRaw, filterKode, filterNama, formatRibuan } from "@/lib/scripts"
import axios from "axios"

// buat data satuan
const satuan = [
  {
    value: "Unit",
    label: "Unit",
  },
  {
    value: "Pcs",
    label: "Pcs",
  },
  {
    value: "Kg",
    label: "Kilogram (Kg)",
  }
]

export default function AddBarangPage() {
  // buat state untuk combobox satuan
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")

  // buat fungsi useState
  // const [formKode, setFormKode] = useState('');
  const [formNama, setFormNama] = useState('');
  // const [formKHarga, setFormHarga] = useState(0);
  // const [formSatuan, setFormSatuan] = useState('');

  const [form, setForm] = useState<{
    code: string;
    nama: string;
    harga: string;
    harga_raw: number;
    satuan: string;
  }>({
    code: "",
    nama: "",
    harga: "",
    harga_raw: 0,
    satuan: "",
  })

  // buat state untuk error
  const [errorKode, setErrorKode] = useState(false);

  // buat fungsi untuk simpan data
  const saveData = async () => {
    // jika ada komponennya yang kosong
    if (form.code === "") {
      setErrorKode(true);
    }
    else {
      setErrorKode(false);
      await axios.post(`${api_barang}`, {
        code: form.code,
        name: formNama,
        harga: form.harga_raw,
        satuan: value,
      })
    }
  };

  return (
    <section className={styles.page}>
      <title>Tambah Data Barang</title>
      {/* buat artikel */}
      <article className='grid sm:grid-cols-2 grid-cols-1 gap-4'>
        {/* area kode */}
        <section>
          <Label htmlFor="txt_kode" className={styles.label}>Kode Barang</Label>
          <Input
            type="text"
            id="txt_kode"
            placeholder="isi kode barang"
            maxLength={10}
            value={form.code}
            onChange={(value) => {
              const result = filterKode(value.target.value);
              setForm({ ...form, code: result })
            }} />

          {errorKode &&
            <Label className={styles.error}>Kode Barang Harus Diisi</Label>
          }
        </section>
        {/* area nama */}
        <section>
          <Label htmlFor="txt_nama" className={styles.label}>Nama Barang</Label>
          <Input type="text" id="txt_nama" placeholder="Nama Barang" maxLength={50}
            value={formNama}
            onChange={(event) => {
              const result = filterNama(event.target.value);
              setFormNama(result)
            }} />
        </section>
        {/* area harga */}
        <section>
          <Label htmlFor="txt_harga" className={styles.label}>Harga Barang</Label>
          <Input type="text" id="txt_harga" placeholder="Harga Barang" maxLength={11}
            value={form.harga}
            onChange={(value) => {
              const result = formatRibuan(filterHarga(value.target.value));
              const result_raw = filterHargaRaw(value.target.value);
              setForm({ ...form, harga: result, harga_raw: Number(result_raw) })
            }} />
        </section>
        {/* area satuan */}
        <section>
          <Label htmlFor="cbo_satuan" className={styles.label}>Satuan Barang</Label>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between"
              >
                {value
                  ? satuan.find((data_satuan) => data_satuan.value === value)?.label
                  : "Pilih Satuan Barang..."}
                <ChevronsUpDown className="opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-full p-0">
              <Command>
                <CommandInput placeholder="Cari Satuan Barang" className="h-9" />
                <CommandList>
                  <CommandEmpty>Data Tidak Ditemukan.</CommandEmpty>
                  <CommandGroup>
                    {satuan.map((data_satuan) => (
                      <CommandItem
                        key={data_satuan.value}
                        value={data_satuan.value}
                        onSelect={(currentValue) => {
                          setValue(currentValue == value ? " " : currentValue)
                          setOpen(false)
                        }}
                      >
                        {data_satuan.label}
                        <Check
                          className={cn(
                            "ml-auto",
                            value == data_satuan.value ? "opacity-100" : "opacity-0"
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </section>
        {/* area tombol */}
        <section>
          <Button className="rounded-full px-8 py-4 mr-2.5"
            onClick={saveData}>{btn_simpan}</Button>
          <Button variant='secondary' className="rounded-full px-8 py-4 ml-2.5 ">{btn_batal}</Button>
        </section>
      </article>
    </section>
  )
}
