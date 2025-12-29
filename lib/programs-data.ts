export interface Program {
  id: string
  title: string
  description: string
  icon: string
}

export const programs: Program[] = [
  {
    id: "1",
    title: "Laman Jejak Pengabdian Masyarakat",
    description:
      "Difungsikan sebagai ruang dokumentasi kegiatan pengabdian, memuat berbagai program, capaian, serta cerita dampak di masyarakat Desa Sukodadi.",
    icon: "Code2",
  },
  {
    id: "2",
    title: "Yellow Bottle Trap",
    description:
      "Digunakan untuk menangkap lalat buah pada tanaman jeruk sehingga menekan populasi hama dan mengurangi kerusakan buah.",
    icon: "Citrus",
  },
  {
    id: "3",
    title: "Survei Kesejahteraan Sosial",
    description:
      "Dilakukan untuk mengevaluasi kondisi kesejahteraan masyarakat Desa Sukodadi.",
    icon: "HeartHandshake",
  },
  {
    id: "4",
    title: "Minimap Desa Sukodadi",
    description:
      "Merupakan peta ringkas yang menampilkan wilayah desa, jaringan jalan, batas wilayah, serta lokasi fasilitas penting untuk memudahkan informasi dan navigasi.",
    icon: "Map",
  },
]
