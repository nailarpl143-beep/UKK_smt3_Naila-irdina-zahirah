'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

type ManagedTypeUnit = {
    idUnitType: number
    namaTypeUnit: string
    branchId: number
    createdAt: string
}

const PAGE_SIZE = 10

export default function TypeUnitManagementPage() {
    const router = useRouter()

    const [typeUnits, setTypeUnits] = useState<ManagedTypeUnit[]>([])
    const [currentPage, setCurrentPage] = useState(1)
    const [totalTypeUnits, setTotalTypeUnits] = useState(0)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState("")

    async function loadTypeUnits(page = currentPage) {
        setIsLoading(true)
        setError("")

        try {
            const response = await fetch(
                `/api/auth/type-unit?page=${page}&pageSize=${PAGE_SIZE}`
            )

            const result = await response.json()

            if (!response.ok) {
                throw new Error(
                    result.error ?? "Gagal memuat Unit Facility."
                )
            }

            setTypeUnits(result.typeUnits)
            setTotalTypeUnits(result.pagination.totalTypeUnits)
            setCurrentPage(result.pagination.page)

        } catch (loadError) {
            setError(
                loadError instanceof Error
                    ? loadError.message
                    : "Gagal memuat Unit Facility."
            )
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        void loadTypeUnits(1)
    }, [])

    function goToPage(page: number) {
        void loadTypeUnits(page)
    }

    async function deleteTypeUnit(item: ManagedTypeUnit) {
        if (!window.confirm(
            `Hapus Unit Facility ${item.namaTypeUnit}?`
        )) return

        setError("")

        try {
            const response = await fetch(
                `/api/auth/type-unit/${item.idUnitType}`,
                {
                    method: "DELETE",
                }
            )

            const result = await response.json()

            if (!response.ok) {
                throw new Error(
                    result.error ?? "Gagal menghapus Unit Facility."
                )
            }

            if (typeUnits.length === 1 && currentPage > 1) {
                await loadTypeUnits(currentPage - 1)
            } else {
                await loadTypeUnits(currentPage)
            }

        } catch (deleteError) {
            setError(
                deleteError instanceof Error
                    ? deleteError.message
                    : "Gagal menghapus Unit Facility."
            )
        }
    }

    const totalPages = Math.max(
        1,
        Math.ceil(totalTypeUnits / PAGE_SIZE)
    )

    return (
        <Card className="m-6 px-4 py-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="mb-1 text-2xl font-bold">
                        Unit Facility Management
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Kelola data Unit Facility.
                    </p>
                </div>

                <Button
                    onClick={() =>
                        router.push("/admin/type-unit/form/add")
                    }
                >
                    <Plus aria-hidden="true" />
                    Tambah Unit Facility
                </Button>
            </div>

            {error && (
                <p
                    role="alert"
                    className="mt-4 text-sm text-destructive"
                >
                    {error}
                </p>
            )}

            <div className="mt-5 overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID Unit</TableHead>
                            <TableHead>Nama Unit Facility</TableHead>
                            <TableHead>Branch ID</TableHead>
                            <TableHead>Dibuat</TableHead>
                            <TableHead className="text-right">
                                Aksi
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center">
                                    Memuat Unit Facility...
                                </TableCell>
                            </TableRow>
                        ) : typeUnits.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center">
                                    Belum ada Unit Facility.
                                </TableCell>
                            </TableRow>
                        ) : (
                            typeUnits.map((item) => (
                                <TableRow key={item.idUnitType}>
                                    <TableCell>
                                        {item.idUnitType}
                                    </TableCell>

                                    <TableCell className="font-medium">
                                        {item.namaTypeUnit}
                                    </TableCell>

                                    <TableCell>
                                        {item.branchId}
                                    </TableCell>

                                    <TableCell>
                                        {new Date(
                                            item.createdAt
                                        ).toLocaleDateString("id-ID")}
                                    </TableCell>

                                    <TableCell>
                                        <div className="flex justify-end gap-1">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                title="Edit Unit Facility"
                                                onClick={() =>
                                                    router.push(
                                                        `/admin/type-unit/form/${item.idUnitType}`
                                                    )
                                                }
                                            >
                                                <Pencil aria-hidden="true" />
                                            </Button>

                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                title="Hapus Unit Facility"
                                                onClick={() =>
                                                    void deleteTypeUnit(item)
                                                }
                                            >
                                                <Trash2 aria-hidden="true" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious
                                href="#"
                                aria-disabled={currentPage === 1 || isLoading}
                                className={
                                    currentPage === 1 || isLoading
                                        ? "pointer-events-none opacity-50"
                                        : undefined
                                }
                                onClick={(event) => {
                                    event.preventDefault()

                                    if (currentPage > 1 && !isLoading) {
                                        goToPage(currentPage - 1)
                                    }
                                }}
                            />
                        </PaginationItem>

                        {getPageItems(currentPage, totalPages).map(
                            (item, index) => (
                                <PaginationItem key={`${item}-${index}`}>
                                    {item === "ellipsis" ? (
                                        <PaginationEllipsis />
                                    ) : (
                                        <PaginationLink
                                            href="#"
                                            isActive={item === currentPage}
                                            onClick={(event) => {
                                                event.preventDefault()

                                                if (
                                                    !isLoading &&
                                                    item !== currentPage
                                                ) {
                                                    goToPage(item)
                                                }
                                            }}
                                        >
                                            {item}
                                        </PaginationLink>
                                    )}
                                </PaginationItem>
                            )
                        )}

                        <PaginationItem>
                            <PaginationNext
                                href="#"
                                aria-disabled={
                                    currentPage === totalPages || isLoading
                                }
                                className={
                                    currentPage === totalPages || isLoading
                                        ? "pointer-events-none opacity-50"
                                        : undefined
                                }
                                onClick={(event) => {
                                    event.preventDefault()

                                    if (
                                        currentPage < totalPages &&
                                        !isLoading
                                    ) {
                                        goToPage(currentPage + 1)
                                    }
                                }}
                            />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </Card>
    )
}

function getPageItems(
    currentPage: number,
    totalPages: number
): Array<number | "ellipsis"> {
    if (totalPages <= 4) {
        return Array.from(
            { length: totalPages },
            (_, index) => index + 1
        )
    }

    if (currentPage <= 2) {
        return [1, 2, 3, "ellipsis"]
    }

    if (currentPage >= totalPages - 1) {
        return [
            "ellipsis",
            totalPages - 2,
            totalPages - 1,
            totalPages,
        ]
    }

    return [
        1,
        "ellipsis",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "ellipsis",
    ]
}