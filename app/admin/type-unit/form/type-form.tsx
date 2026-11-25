
'use client'

import { useEffect, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type FacilityData = {
  kodeFacility: string
  namaFacility: string
}

type TypeUnitFormData = {
  idUnitType: number
  namaTypeUnit: string
  branchId: number
  facility?: {
    kodeFacility: string
    facility?: {
      namaFacility: string
    }
  }[]
}

type TypeUnitFormProps = {
  idUnitType?: string
}

export function TypeUnitForm({ idUnitType }: TypeUnitFormProps) {
  const router = useRouter()

  const [namaTypeUnit, setNamaTypeUnit] = useState("")
  const [facilities, setFacilities] = useState<FacilityData[]>([])
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [isEdit, setIsEdit] = useState(false)

  // AMBIL DATA FACILITY
  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        const response = await fetch(
          "/api/auth/facility?page=1&pageSize=100"
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(
            result.message || result.error || "Gagal mengambil data facility"
          )
        }

        setFacilities(result.facility || [])
      } catch (err) {
        console.error(err)
        setError("Gagal mengambil data facility")
      }
    }

    fetchFacilities()
  }, [])

  // AMBIL DETAIL TYPE UNIT UNTUK EDIT
  useEffect(() => {
    if (!idUnitType) return

    const fetchTypeUnit = async () => {
      try {
        const response = await fetch(
          `/api/auth/type-unit/${idUnitType}`
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(
            result.message || result.error || "Gagal mengambil data type unit"
          )
        }

        const data: TypeUnitFormData = result.typeUnit

        setNamaTypeUnit(data.namaTypeUnit)

        setSelectedFacilities(
          data.facility?.map((item) => item.kodeFacility) || []
        )

        setIsEdit(true)
      } catch (err) {
        console.error(err)
        setError("Gagal mengambil data type unit")
      }
    }

    fetchTypeUnit()
  }, [idUnitType])

  // PILIH / BATAL PILIH FACILITY
  const handleFacilityChange = (kodeFacility: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(kodeFacility)
        ? prev.filter((item) => item !== kodeFacility)
        : [...prev, kodeFacility]
    )
  }

  // SIMPAN DATA TYPE UNIT
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (selectedFacilities.length === 0) {
      setError("Pilih minimal satu Facility.")
      return
    }

    setLoading(true)
    setError("")

    try {
      const url = idUnitType
        ? `/api/auth/type-unit/${idUnitType}`
        : "/api/auth/type-unit"

      const method = idUnitType ? "PATCH" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          namaTypeUnit,
          branchId: selectedFacilities.length,
          facility: selectedFacilities,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Gagal menyimpan data"
        )
      }

      router.push("/admin/type-unit")
      router.refresh()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            {isEdit ? "Edit Type Unit" : "Tambah Type Unit"}
          </h1>

          <p className="text-sm text-muted-foreground">
            Kelola data Type Unit Facility
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/type-unit")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
      </div>

      {/* FORM */}
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">

          {error && (
            <div className="rounded-md bg-red-100 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* NAMA TYPE UNIT */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Nama Unit Facility
            </label>

            <Input
              value={namaTypeUnit}
              onChange={(e) => setNamaTypeUnit(e.target.value)}
              placeholder="Masukkan nama unit facility"
              required
            />
          </div>

          {/* PILIH FACILITY */}
          <div className="space-y-3">
            <label className="text-sm font-medium">
              Pilih Facility
            </label>

            <div className="rounded-md border p-4 space-y-3">
              {facilities.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Belum ada data facility
                </p>
              ) : (
                facilities.map((item) => (
                  <label
                    key={item.kodeFacility}
                    className="flex cursor-pointer items-center gap-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFacilities.includes(
                        item.kodeFacility
                      )}
                      onChange={() =>
                        handleFacilityChange(item.kodeFacility)
                      }
                      className="h-4 w-4"
                    />

                    <span>
                      {item.namaFacility} ({item.kodeFacility})
                    </span>
                  </label>
                ))
              )}
            </div>

            <p className="text-xs text-muted-foreground">
              {selectedFacilities.length} Facility dipilih
            </p>
          </div>

          {/* TOMBOL */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/admin/type-unit")}
              disabled={loading}
            >
              <X className="mr-2 h-4 w-4" />
              Batal
            </Button>

            <Button type="submit" disabled={loading}>
              {loading
                ? "Menyimpan..."
                : isEdit
                  ? "Update"
                  : "Simpan"}
            </Button>
          </div>

        </form>
      </Card>
    </div>
  )
}
