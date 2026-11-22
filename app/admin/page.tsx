export default function Dashboard() {
  return (
    <div className="px-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p>Halaman dashboard</p>
    </div>
  )
}

// page tsx (pertama)
//item

// ...-form
// hapus sampe ada komen dibawah [userId]
// hapus userId dibawah body json stringif

// id route ts
// bagian transaction atas catch tambah return next response.json({jurusan/category/user})
// (salin aja dibawah IsMisiing)

// dibawah select category
// })
// tambahin return update

// di baris 50an dibawah category tidak ditemukan)}
// tambahin return seperti yang pertama

// category route ts
// bagian transaction yang atas dihapus, lalu bawahnha tambahin next response.json ({...}),({status: 201})

// npx prisma migrate dev
// npx prisma generate

// - ini kode pentingnya
// 1. npx prisma validate
// 2. Buat dan terapkan migration pertama
// 3. npx prisma migrate dev --name init
// 4. Generate Prisma Client
// 5. npx prisma generate
// 6. Buka Prisma Studio untuk melihat data
// 7. npx prisma studio

// - kalo error pas migrate ikutin aja
// 1. npx prisma migrate dev
// 2. npx prisma generate

// - push github 
// git init
// git add .
// git commit -m "upload awal proyek ukk"
// git branch -M main
// git remote add origin https://github.com/Kaasamp/ukk-smt3-.git
// git push -u origin main

// - git
// dikarenakan git baru di install jadi kita wajib gunakan 

// git config --global user.name "K"
// git config --global user.email "email_github_kamu@gmail.com"

// sesuaikan dengan yang ada di akun github

// untuk Memastikan sudah tersimpan atau belum
// git config --list

// jika sudah terhubung dengan repo lain gunakan kode ini
// git remote set-url origin https://github.com//latihan_ukk.git
// git push -u origin master

// // 'use client'

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import { Pencil, Plus, Trash2, Printer } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Card } from "@/components/ui/card"

// import {
//     Pagination,
//     PaginationContent,
//     PaginationEllipsis,
//     PaginationItem,
//     PaginationLink,
//     PaginationNext,
//     PaginationPrevious,
// } from "@/components/ui/pagination"

// import {
//     Table,
//     TableBody,
//     TableCell,
//     TableHead,
//     TableHeader,
//     TableRow,
// } from "@/components/ui/table"

// // ==================================================
// // TIPE DATA USER
// // ==================================================

// type ManagedUser = {
//     id: number
//     fullname: string
//     email: string
//     role: string
//     createdAt: string
// }

// const PAGE_SIZE = 10

// // ==================================================
// // FUNGSI KOP SURAT
// // ==================================================

// function KopSurat() {
//     return (
//         <header className="hidden items-center border-b-4 border-double border-black pb-4 mb-6 print:flex">

//             {/* LOGO SEKOLAH */}
//             <img
//                 src="/img/smkmvp.jpg"
//                 alt="Logo SMK MVP ARS Internasional"
//                 className="mr-5 h-20 w-20 shrink-0 object-contain"
//             />

//             {/* IDENTITAS SEKOLAH */}
//             <div className="flex-1 text-center text-black">
//                 <p className="text-sm font-semibold uppercase tracking-wide">
//                     PEMERINTAH PROVINSI JAWA BARAT
//                 </p>

//                 <p className="text-sm font-semibold uppercase">
//                     DINAS PENDIDIKAN
//                 </p>

//                 <h2 className="text-xl font-bold uppercase tracking-wider">
//                     SMK MVP ARS INTERNASIONAL
//                 </h2>

//                 <p className="mt-1 text-xs">
//                     Jl. Sekolah Internasional No. 1-6, Kota Bandung,
//                     Jawa Barat | Telp: (022) 720-xxxx
//                 </p>

//                 <p className="text-xs">
//                     Website: www.smkmvp.sch.id |
//                     Email: info@smkmvp.sch.id
//                 </p>
//             </div>
//         </header>
//     )
// }

// // ==================================================
// // FUNGSI JUDUL LAPORAN
// // ==================================================

// function JudulLaporan({
//     tanggalCetak,
// }: {
//     tanggalCetak: string
// }) {
//     return (
//         <div className="mb-5 hidden text-center text-black print:block">
//             <h3 className="text-base font-bold uppercase underline">
//                 LAPORAN DATA USER
//             </h3>

//             <p className="mt-1 text-xs">
//                 Dicetak pada tanggal: {tanggalCetak}
//             </p>
//         </div>
//     )
// }

// // ==================================================
// // HALAMAN MANAJEMEN USER
// // ==================================================

// export default function UserManagementPage() {
//     const router = useRouter()

//     const [user, setUser] = useState<ManagedUser[]>([])
//     const [currentPage, setCurrentPage] = useState(1)
//     const [totalUser, setTotalUser] = useState(0)
//     const [isLoading, setIsLoading] = useState(true)
//     const [error, setError] = useState("")
//     const [tanggalCetak, setTanggalCetak] = useState("")

//     // ==================================================
//     // MENGAMBIL DATA USER DARI API
//     // ==================================================

//     async function loadUser(page = currentPage) {
//         setIsLoading(true)
//         setError("")

//         try {
//             const response = await fetch(
//                 `/api/auth/users?page=${page}&pageSize=${PAGE_SIZE}`
//             )

//             const result = await response.json()

//             if (!response.ok) {
//                 throw new Error(result.error ?? "Gagal memuat user.")
//             }

//             setUser(result.users)
//             setTotalUser(result.pagination.totalUsers)
//             setCurrentPage(result.pagination.page)

//         } catch (loadError) {
//             setError(
//                 loadError instanceof Error
//                     ? loadError.message
//                     : "Gagal memuat user."
//             )
//         } finally {
//             setIsLoading(false)
//         }
//     }

//     // ==================================================
//     // MEMUAT DATA PERTAMA KALI
//     // ==================================================

//     useEffect(() => {
//         void loadUser(1)
//     }, [])

//     // ==================================================
//     // PINDAH HALAMAN PAGINATION
//     // ==================================================

//     function goToPage(page: number) {
//         setCurrentPage(page)
//         void loadUser(page)
//     }

//     // ==================================================
//     // HAPUS DATA USER
//     // ==================================================

//     async function deleteUser(item: ManagedUser) {
//         if (!window.confirm(`Hapus user ${item.fullname}?`)) return

//         setError("")

//         try {
//             const response = await fetch(
//                 `/api/auth/users/${item.id}`,
//                 {
//                     method: "DELETE",
//                 }
//             )

//             const result = await response.json()

//             if (!response.ok) {
//                 throw new Error(
//                     result.error ?? "Gagal menghapus user."
//                 )
//             }

//             if (user.length === 1 && currentPage > 1) {
//                 await loadUser(currentPage - 1)
//             } else {
//                 await loadUser(currentPage)
//             }

//         } catch (deleteError) {
//             setError(
//                 deleteError instanceof Error
//                     ? deleteError.message
//                     : "Gagal menghapus user."
//             )
//         }
//     }

//     // ==================================================
//     // MENGHITUNG TOTAL HALAMAN
//     // ==================================================

//     const totalPages = Math.max(
//         1,
//         Math.ceil(totalUser / PAGE_SIZE)
//     )

//     // ==================================================
//     // FUNGSI CETAK LAPORAN
//     // ==================================================

//     function handlePrint() {
//         const today = new Date().toLocaleDateString("id-ID", {
//             day: "numeric",
//             month: "long",
//             year: "numeric",
//         })

//         setTanggalCetak(today)

//         setTimeout(() => {
//             window.print()
//         }, 100)
//     }

//     // ==================================================
//     // TAMPILAN HALAMAN
//     // ==================================================

//     return (
//         <Card className="m-6 px-4 print:m-0 print:border-0 print:shadow-none">

//             {/* ================= KOP SURAT ================= */}
//             <KopSurat />

//             {/* ================= JUDUL LAPORAN ================= */}
//             <JudulLaporan tanggalCetak={tanggalCetak} />

//             {/* ================= HEADER HALAMAN ================= */}
//             <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
//                 <div>
//                     <h1 className="mb-1 text-2xl font-bold">
//                         User
//                     </h1>

//                     <p className="text-sm text-muted-foreground">
//                         Kelola data user.
//                     </p>
//                 </div>

//                 {/* TOMBOL CETAK DAN TAMBAH USER */}
//                 <div className="flex gap-2">
//                     <Button
//                         variant="outline"
//                         onClick={handlePrint}
//                     >
//                         <Printer aria-hidden="true" />
//                         Cetak Laporan
//                     </Button>

//                     <Button
//                         onClick={() =>
//                             router.push("/admin/user-management/form/add")
//                         }
//                     >
//                         <Plus aria-hidden="true" />
//                         Tambah User
//                     </Button>
//                 </div>
//             </div>

//             {/* ================= PESAN ERROR ================= */}
//             {error && (
//                 <p
//                     role="alert"
//                     className="mt-4 text-sm text-destructive print:hidden"
//                 >
//                     {error}
//                 </p>
//             )}

//             {/* ================= TABEL USER ================= */}
//             <div className="mt-5 overflow-x-auto">
//                 <Table>
//                     <TableHeader>
//                         <TableRow>
//                             <TableHead>ID</TableHead>
//                             <TableHead>Nama Lengkap</TableHead>
//                             <TableHead>Email</TableHead>
//                             <TableHead>Role</TableHead>
//                             <TableHead>Dibuat</TableHead>

//                             <TableHead className="text-right print:hidden">
//                                 Aksi
//                             </TableHead>
//                         </TableRow>
//                     </TableHeader>

//                     <TableBody>
//                         {isLoading ? (
//                             <TableRow>
//                                 <TableCell colSpan={6} className="text-center">
//                                     Memuat user...
//                                 </TableCell>
//                             </TableRow>
//                         ) : user.length === 0 ? (
//                             <TableRow>
//                                 <TableCell colSpan={6} className="text-center">
//                                     Belum ada user.
//                                 </TableCell>
//                             </TableRow>
//                         ) : (
//                             user.map((item) => (
//                                 <TableRow key={item.id}>
//                                     <TableCell>
//                                         {item.id}
//                                     </TableCell>

//                                     <TableCell className="font-medium">
//                                         {item.fullname}
//                                     </TableCell>

//                                     <TableCell>
//                                         {item.email}
//                                     </TableCell>

//                                     <TableCell>
//                                         {item.role}
//                                     </TableCell>

//                                     <TableCell>
//                                         {new Date(
//                                             item.createdAt
//                                         ).toLocaleDateString("id-ID")}
//                                     </TableCell>

//                                     <TableCell className="print:hidden">
//                                         <div className="flex justify-end gap-1">
//                                             <Button
//                                                 type="button"
//                                                 variant="ghost"
//                                                 size="icon"
//                                                 aria-label={`Edit ${item.fullname}`}
//                                                 title="Edit user"
//                                                 onClick={() =>
//                                                     router.push(
//                                                         `/admin/user-management/form/${item.id}`
//                                                     )
//                                                 }
//                                             >
//                                                 <Pencil aria-hidden="true" />
//                                             </Button>

//                                             <Button
//                                                 type="button"
//                                                 variant="ghost"
//                                                 size="icon"
//                                                 aria-label={`Hapus ${item.fullname}`}
//                                                 title="Hapus user"
//                                                 onClick={() =>
//                                                     void deleteUser(item)
//                                                 }
//                                             >
//                                                 <Trash2 aria-hidden="true" />
//                                             </Button>
//                                         </div>
//                                     </TableCell>
//                                 </TableRow>
//                             ))
//                         )}
//                     </TableBody>
//                 </Table>
//             </div>

//             {/* ================= PAGINATION ================= */}
//             <div className="mt-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
//                 <Pagination>
//                     <PaginationContent>
//                         <PaginationItem>
//                             <PaginationPrevious
//                                 href="#"
//                                 aria-disabled={
//                                     currentPage === 1 || isLoading
//                                 }
//                                 className={
//                                     currentPage === 1 || isLoading
//                                         ? "pointer-events-none opacity-50"
//                                         : undefined
//                                 }
//                                 onClick={(event) => {
//                                     event.preventDefault()

//                                     if (currentPage > 1 && !isLoading) {
//                                         goToPage(currentPage - 1)
//                                     }
//                                 }}
//                             />
//                         </PaginationItem>

//                         {getPageItems(currentPage, totalPages).map(
//                             (item, index) => (
//                                 <PaginationItem key={`${item}-${index}`}>
//                                     {item === "ellipsis" ? (
//                                         <PaginationEllipsis />
//                                     ) : (
//                                         <PaginationLink
//                                             href="#"
//                                             isActive={item === currentPage}
//                                             aria-label={`Go to page ${item}`}
//                                             onClick={(event) => {
//                                                 event.preventDefault()

//                                                 if (
//                                                     !isLoading &&
//                                                     item !== currentPage
//                                                 ) {
//                                                     goToPage(item)
//                                                 }
//                                             }}
//                                         >
//                                             {item}
//                                         </PaginationLink>
//                                     )}
//                                 </PaginationItem>
//                             )
//                         )}

//                         <PaginationItem>
//                             <PaginationNext
//                                 href="#"
//                                 aria-disabled={
//                                     currentPage === totalPages || isLoading
//                                 }
//                                 className={
//                                     currentPage === totalPages || isLoading
//                                         ? "pointer-events-none opacity-50"
//                                         : undefined
//                                 }
//                                 onClick={(event) => {
//                                     event.preventDefault()

//                                     if (
//                                         currentPage < totalPages &&
//                                         !isLoading
//                                     ) {
//                                         goToPage(currentPage + 1)
//                                     }
//                                 }}
//                             />
//                         </PaginationItem>
//                     </PaginationContent>
//                 </Pagination>
//             </div>

//         </Card>
//     )
// }

// // ==================================================
// // FUNGSI ITEM PAGINATION
// // ==================================================

// function getPageItems(
//     currentPage: number,
//     totalPages: number
// ): Array<number | "ellipsis"> {
//     if (totalPages <= 4) {
//         return Array.from(
//             { length: totalPages },
//             (_, index) => index + 1
//         )
//     }

//     if (currentPage <= 2) {
//         return [1, 2, 3, "ellipsis"]
//     }

//     if (currentPage >= totalPages - 1) {
//         return [
//             "ellipsis",
//             totalPages - 2,
//             totalPages - 1,
//             totalPages,
//         ]
//     }

//     return [
//         1,
//         "ellipsis",
//         currentPage - 1,
//         currentPage,
//         currentPage + 1,
//         "ellipsis",
//     ]
// }
