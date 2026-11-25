
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

const facilityFields = {
    kodeFacility: true,
    namaFacility: true,
    createdAt: true,
    updatedAt: true,
} as const

type RouteContext = {
    params: Promise<{ id: string }>
}

function isMissingFacility(error: unknown) {
    return (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2025"
    )
}

// GET DETAIL FACILITY
export async function GET(
    _request: Request,
    context: RouteContext
) {
    const { id } = await context.params

    if (!id) {
        return NextResponse.json(
            { error: "Kode facility tidak valid." },
            { status: 400 }
        )
    }

    try {
        const facility = await prisma.facility.findUnique({
            where: {
                kodeFacility: id,
            },
            select: facilityFields,
        })

        if (!facility) {
            return NextResponse.json(
                { error: "Facility tidak ditemukan." },
                { status: 404 }
            )
        }

        return NextResponse.json({ facility })
    } catch (error) {
        console.error("Failed to fetch facility:", error)

        return NextResponse.json(
            { error: "Gagal memuat data facility." },
            { status: 500 }
        )
    }
}

// UPDATE FACILITY
export async function PATCH(
    request: Request,
    context: RouteContext
) {
    const { id } = await context.params

    if (!id) {
        return NextResponse.json(
            { error: "Kode facility tidak valid." },
            { status: 400 }
        )
    }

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

    if (!namaFacility || namaFacility.length > 191) {
        return NextResponse.json(
            { error: "Nama facility tidak valid." },
            { status: 400 }
        )
    }

    try {
        const facility = await prisma.facility.update({
            where: {
                kodeFacility: id,
            },
            data: {
                namaFacility,
            },
            select: facilityFields,
        })

        return NextResponse.json({
            message: "Facility berhasil diperbarui.",
            facility,
        })
    } catch (error) {
        if (isMissingFacility(error)) {
            return NextResponse.json(
                { error: "Facility tidak ditemukan." },
                { status: 404 }
            )
        }

        console.error("Failed to update facility:", error)

        return NextResponse.json(
            { error: "Gagal memperbarui facility." },
            { status: 500 }
        )
    }
}

// DELETE FACILITY
export async function DELETE(
    _request: Request,
    context: RouteContext
) {
    const { id } = await context.params

    if (!id) {
        return NextResponse.json(
            { error: "Kode facility tidak valid." },
            { status: 400 }
        )
    }

    try {
        await prisma.facility.delete({
            where: {
                kodeFacility: id,
            },
        })

        return NextResponse.json({
            success: true,
            message: "Facility berhasil dihapus.",
        })
    } catch (error) {
        if (isMissingFacility(error)) {
            return NextResponse.json(
                { error: "Facility tidak ditemukan." },
                { status: 404 }
            )
        }

        console.error("Failed to delete facility:", error)

        return NextResponse.json(
            { error: "Gagal menghapus facility." },
            { status: 500 }
        )
    }
}
