import { View, Text } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

export default function BarangEditPage() {
    // buat hook untuk mengambil nilai slug
    const {index} = useLocalSearchParams();

    console.log(index);

  return (
    <View>
      <Text>Ubah Data Barang : {index}</Text>
    </View>
  )
}