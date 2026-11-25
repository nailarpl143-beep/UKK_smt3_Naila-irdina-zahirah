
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

type RouteContext = {
    params: Promise<{ id: string }>
}

function isMissingTypeUnit(error: unknown) {
    return (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2025"
    )
}

// GET DETAIL TYPE UNIT + RELASI FACILITY
export async function GET(
    _request: Request,
    context: RouteContext
) {
    const { id } = await context.params
    const idUnitType = Number(id)

    if (!Number.isInteger(idUnitType) || idUnitType <= 0) {
        return NextResponse.json(
            { error: "ID type unit tidak valid." },
            { status: 400 }
        )
    }

    try {
        const typeUnit = await prisma.typeUnit.findUnique({
            where: {
                idUnitType,
            },
            select: typeUnitFields,
        })

        if (!typeUnit) {
            return NextResponse.json(
                { error: "Type unit tidak ditemukan." },
                { status: 404 }
            )
        }

        return NextResponse.json({ typeUnit })
    } catch (error) {
        console.error("Failed to fetch type unit:", error)

        return NextResponse.json(
            { error: "Gagal memuat data type unit." },
            { status: 500 }
        )
    }
}

// UPDATE TYPE UNIT + RELASI FACILITY
export async function PATCH(
    request: Request,
    context: RouteContext
) {
    const { id } = await context.params
    const idUnitType = Number(id)

    if (!Number.isInteger(idUnitType) || idUnitType <= 0) {
        return NextResponse.json(
            { error: "ID type unit tidak valid." },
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
        const typeUnit = await prisma.$transaction(async (tx) => {
            // CEK TYPE UNIT
            const existingTypeUnit = await tx.typeUnit.findUnique({
                where: {
                    idUnitType,
                },
                select: {
                    idUnitType: true,
                },
            })

            if (!existingTypeUnit) {
                throw new Error("TYPE_UNIT_NOT_FOUND")
            }

            // UPDATE DATA TYPE UNIT
            await tx.typeUnit.update({
                where: {
                    idUnitType,
                },
                data: {
                    namaTypeUnit,
                    branchId,
                },
            })

            // HAPUS RELASI FACILITY LAMA
            await tx.typeUnitFacility.deleteMany({
                where: {
                    idUnitType,
                },
            })

            // SIMPAN RELASI FACILITY BARU
            if (facility.length > 0) {
                await tx.typeUnitFacility.createMany({
                    data: facility.map((kodeFacility) => ({
                        idUnitType,
                        kodeFacility,
                    })),
                })
            }

            // AMBIL DATA TERBARU
            return await tx.typeUnit.findUnique({
                where: {
                    idUnitType,
                },
                select: typeUnitFields,
            })
        })

        return NextResponse.json({
            message: "Type unit berhasil diperbarui.",
            typeUnit,
        })
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === "TYPE_UNIT_NOT_FOUND"
        ) {
            return NextResponse.json(
                { error: "Type unit tidak ditemukan." },
                { status: 404 }
            )
        }

        console.error("Failed to update type unit:", error)

        return NextResponse.json(
            {
                error: "Gagal memperbarui type unit. Periksa data Facility.",
            },
            { status: 500 }
        )
    }
}

// DELETE TYPE UNIT + RELASI FACILITY
export async function DELETE(
    _request: Request,
    context: RouteContext
) {
    const { id } = await context.params
    const idUnitType = Number(id)

    if (!Number.isInteger(idUnitType) || idUnitType <= 0) {
        return NextResponse.json(
            { error: "ID type unit tidak valid." },
            { status: 400 }
        )
    }

    try {
        await prisma.$transaction(async (tx) => {
            // HAPUS RELASI FACILITY TERLEBIH DAHULU
            await tx.typeUnitFacility.deleteMany({
                where: {
                    idUnitType,
                },
            })

            // HAPUS TYPE UNIT
            await tx.typeUnit.delete({
                where: {
                    idUnitType,
                },
            })
        })

        return NextResponse.json({
            success: true,
            message: "Type unit berhasil dihapus.",
        })
    } catch (error) {
        if (isMissingTypeUnit(error)) {
            return NextResponse.json(
                { error: "Type unit tidak ditemukan." },
                { status: 404 }
            )
        }

        console.error("Failed to delete type unit:", error)

        return NextResponse.json(
            { error: "Gagal menghapus type unit." },
            { status: 500 }
        )
    }
}
