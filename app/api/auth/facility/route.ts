
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

const facilityFields = {
    kodeFacility: true,
    namaFacility: true,
    createdAt: true,
    updatedAt: true,
} as const

function isDuplicateError(error: unknown) {
    return (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2002"
    )
}

// AUTONUMBER KODE FASILITAS
async function generateKodeFacility() {
    const prefix = "FAS"

    const lastData = await prisma.facility.findFirst({
        where: {
            kodeFacility: {
                startsWith: prefix,
            },
        },
        orderBy: {
            kodeFacility: "desc",
        },
        select: {
            kodeFacility: true,
        },
    })

    let number = 1

    if (lastData?.kodeFacility) {
        number =
            Number(
                lastData.kodeFacility.substring(prefix.length)
            ) + 1
    }

    return prefix + String(number).padStart(6, "0")
}

// GET DATA FASILITAS DAN PREVIEW KODE
export async function GET(request: Request) {
    const searchParams = new URL(request.url).searchParams

    // Preview kode fasilitas berikutnya
    if (searchParams.get("preview") === "true") {
        try {
            const kodeFacility = await generateKodeFacility()

            return NextResponse.json({ kodeFacility })
        } catch (error) {
            console.error("Failed to generate kode facility:", error)

            return NextResponse.json(
                { error: "Gagal mengambil kode facility." },
                { status: 500 }
            )
        }
    }

    // Pagination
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
        const totalFacility = await prisma.facility.count()

        const totalPages = Math.max(
            1,
            Math.ceil(totalFacility / pageSize)
        )

        const page =
            Number.isFinite(requestedPage) && requestedPage > 0
                ? Math.min(requestedPage, totalPages)
                : 1

        const facility = await prisma.facility.findMany({
            orderBy: {
                createdAt: "desc",
            },
            skip: (page - 1) * pageSize,
            take: pageSize,
            select: facilityFields,
        })

        return NextResponse.json({
            facility,
            pagination: {
                page,
                pageSize,
                totalFacility,
                totalPages,
            },
        })
    } catch (error) {
        console.error("Failed to fetch facility:", error)

        return NextResponse.json(
            { error: "Gagal memuat data facility." },
            { status: 500 }
        )
    }
}

// TAMBAH FASILITAS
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

    const namaFacility =
        typeof body.namaFacility === "string"
            ? body.namaFacility.trim()
            : ""

    // Validasi nama fasilitas
    if (!namaFacility || namaFacility.length > 191) {
        return NextResponse.json(
            { error: "Nama facility tidak valid." },
            { status: 400 }
        )
    }

    try {
        // Generate kode otomatis
        const kodeFacility = await generateKodeFacility()

        // Simpan data fasilitas
        const facility = await prisma.facility.create({
            data: {
                kodeFacility,
                namaFacility,
            },
            select: facilityFields,
        })

        return NextResponse.json(
            {
                message: "Facility berhasil ditambahkan.",
                facility,
            },
            { status: 201 }
        )
    } catch (error) {
        if (isDuplicateError(error)) {
            return NextResponse.json(
                {
                    error: "Kode facility sudah digunakan. Silakan coba lagi.",
                },
                { status: 409 }
            )
        }

        console.error("Failed to create facility:", error)

        return NextResponse.json(
            { error: "Gagal membuat facility. Periksa koneksi database." },
            { status: 500 }
        )
    }
}
