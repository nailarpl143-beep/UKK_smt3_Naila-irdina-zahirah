
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

const typeUnitFields = {
    idUnitType: true,
    namaTypeUnit: true,
    branchId: true,
    createdAt: true,
    updatedAt: true,
    facility: {
        select: {
            kodeFacility: true,
            facility: {
                select: {
                    namaFacility: true,
                },
            },
        },
    },
} as const

// GET DATA TYPE UNIT + PAGINATION
export async function GET(request: Request) {
    const searchParams = new URL(request.url).searchParams

    const requestedPage = Number.parseInt(
        searchParams.get("page") ?? "1",
        10
    )

    const requestedPageSize = Number.parseInt(
        searchParams.get("pageSize") ?? "10",
        10
    )

    const pageSize = Number.isFinite(requestedPageSize)
        ? Math.min(100, Math.max(1, requestedPageSize))
        : 10

    try {
        const totalTypeUnits = await prisma.typeUnit.count()

        const totalPages = Math.max(
            1,
            Math.ceil(totalTypeUnits / pageSize)
        )

        const page =
            Number.isFinite(requestedPage) && requestedPage > 0
                ? Math.min(requestedPage, totalPages)
                : 1

        const typeUnits = await prisma.typeUnit.findMany({
            orderBy: {
                idUnitType: "desc",
            },
            skip: (page - 1) * pageSize,
            take: pageSize,
            select: typeUnitFields,
        })

        return NextResponse.json({
            typeUnits,
            pagination: {
                page,
                pageSize,
                totalTypeUnits,
                totalPages,
            },
        })
    } catch (error) {
        console.error("Failed to fetch type unit:", error)

        return NextResponse.json(
            { error: "Gagal memuat data type unit." },
            { status: 500 }
        )
    }
}

// TAMBAH TYPE UNIT + RELASI FACILITY
export async function POST(request: Request) {
    let body: Record<string, unknown>

    try {
        body = await request.json()
    } catch {
        return NextResponse.json(
            { error: "Format request tidak valid." },
            { status: 400 }
        )
    }

    const namaTypeUnit =
        typeof body.namaTypeUnit === "string"
            ? body.namaTypeUnit.trim()
            : ""

    const branchId = Number(body.branchId)

    const facility = Array.isArray(body.facility)
        ? [...new Set(
            body.facility.filter(
                (item): item is string =>
                    typeof item === "string" && item.trim() !== ""
            ).map((item) => item.trim())
        )]
        : []

    // VALIDASI NAMA
    if (!namaTypeUnit || namaTypeUnit.length > 191) {
        return NextResponse.json(
            { error: "Nama type unit tidak valid." },
            { status: 400 }
        )
    }

    // VALIDASI BRANCH
    if (!Number.isInteger(branchId) || branchId <= 0) {
        return NextResponse.json(
            { error: "Branch ID harus berupa angka positif." },
            { status: 400 }
        )
    }

    // VALIDASI FACILITY
    if (
        !Array.isArray(body.facility) ||
        facility.length !== body.facility.length
    ) {
        return NextResponse.json(
            { error: "Daftar Facility tidak valid." },
            { status: 400 }
        )
    }

    try {
        // BUAT TYPE UNIT SEKALIGUS RELASI FACILITY
        const typeUnit = await prisma.typeUnit.create({
            data: {
                namaTypeUnit,
                branchId,
                facility: {
                    create: facility.map((kodeFacility) => ({
                        facility: {
                            connect: {
                                kodeFacility,
                            },
                        },
                    })),
                },
            },
            select: typeUnitFields,
        })

        return NextResponse.json(
            {
                message: "Type Unit berhasil ditambahkan.",
                typeUnit,
            },
            { status: 201 }
        )
    } catch (error) {
        console.error("Failed to create type unit:", error)

        return NextResponse.json(
            {
                error: "Gagal membuat Type Unit. Periksa data Facility dan koneksi database.",
            },
            { status: 500 }
        )
    }
}
