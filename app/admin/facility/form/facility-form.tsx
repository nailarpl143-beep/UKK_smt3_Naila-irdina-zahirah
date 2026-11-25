
'use client'

import { useEffect, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type FacilityFormData = {
  kodeFacility: string
  namaFacility: string
  createdAt?: string
}

type FacilityFormProps = {
  kodeFacility?: string
}

export function FacilityForm({ kodeFacility: kodeFacilityParam }: FacilityFormProps) {
  const router = useRouter()

  const [facility, setFacility] = useState<FacilityFormData | null>(null)
  const [isLoading, setIsLoading] = useState(Boolean(kodeFacilityParam))
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState("")

  const [kodeFacility, setKodeFacility] = useState("")
  const [namaFacility, setNamaFacility] = useState("")

  // Ambil data Facility ketika halaman edit dibuka
  useEffect(() => {
    if (!kodeFacilityParam) {
      setFacility(null)
      setKodeFacility("")
      setNamaFacility("")
      setIsLoading(false)
      return
    }

    const currentKodeFacility = kodeFacilityParam
    let isActive = true

    async function loadFacility() {
      try {
        const response = await fetch(
          `/api/auth/facility/${encodeURIComponent(currentKodeFacility)}`,
          {
            cache: "no-store",
          }
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(
            result.error ?? "Gagal memuat facility."
          )
        }

        if (isActive) {
          setFacility(result.facility)
          setKodeFacility(result.facility.kodeFacility ?? "")
          setNamaFacility(result.facility.namaFacility ?? "")
        }
      } catch (loadError) {
        if (isActive) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Gagal memuat facility."
          )
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    void loadFacility()

    return () => {
      isActive = false
    }
  }, [kodeFacilityParam])

  // Ambil kode Facility berikutnya dari database ketika tambah Facility
  useEffect(() => {
    if (kodeFacilityParam) return

    let isActive = true

    async function loadNextKodeFacility() {
      setKodeFacility("")
      setError("")

      try {
          const response = await fetch(
            "/api/auth/facility?preview=true",
            {
              cache: "no-store",
            }
          )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(
            result.error ?? "Gagal mengambil kode facility."
          )
        }

        if (isActive) {
          setKodeFacility(result.kodeFacility ?? "")
        }
      } catch (loadError) {
        if (isActive) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Gagal mengambil kode facility."
          )
        }
      }
    }

    void loadNextKodeFacility()

    return () => {
      isActive = false
    }
  }, [kodeFacilityParam])

  // Proses simpan data Facility
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!kodeFacilityParam && !kodeFacility) {
      setError("Kode facility belum berhasil dimuat.")
      return
    }

    setIsSaving(true)
    setError("")

    try {
      const response = await fetch(
        kodeFacilityParam
          ? `/api/auth/facility/${encodeURIComponent(kodeFacilityParam)}`
          : "/api/auth/facility",
        {
          method: kodeFacilityParam ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...(!kodeFacilityParam ? { kodeFacility } : {}),
            namaFacility: namaFacility.trim(),
          }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error ?? "Gagal menyimpan facility."
        )
      }

      router.push("/admin/facility")
      router.refresh()
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Gagal menyimpan facility."
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Card className="m-6 px-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">
          {kodeFacilityParam ? "Edit Facility" : "Tambah Facility"}
        </h1>

        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/facility")}
        >
          <ArrowLeft aria-hidden="true" />
          Kembali
        </Button>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="mt-5 text-sm text-muted-foreground">
          Memuat facility...
        </p>
      ) : kodeFacilityParam && !facility ? null : (
        <form
          onSubmit={handleSubmit}
          className="mt-5 grid gap-4 rounded-md border p-4 sm:grid-cols-2"
        >
          <div className="grid gap-1.5">
            <label
              htmlFor="kodeFacility"
              className="text-sm font-medium"
            >
              Kode Facility
            </label>

          <Input
            id="kodeFacility"
            value={kodeFacility ?? ""}
            readOnly
            placeholder="Memuat kode..."
            className="bg-muted cursor-not-allowed"
          />
          </div>

          <div className="grid gap-1.5">
            <label
              htmlFor="namaFacility"
              className="text-sm font-medium"
            >
              Nama Facility
            </label>

          <Input
            id="namaFacility"
            value={namaFacility ?? ""}
            onChange={(event) => setNamaFacility(event.target.value)}
            required
            maxLength={191}
            placeholder="Masukkan nama facility"
          />
          </div>

          <div className="flex justify-end gap-2 sm:col-span-2">
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                router.push("/admin/facility")
              }
              disabled={isSaving}
            >
              <X aria-hidden="true" />
              Batal
            </Button>

            <Button
              type="submit"
              disabled={isSaving || (!kodeFacilityParam && !kodeFacility)}
            >
              {isSaving
                ? "Menyimpan..."
                : facility
                  ? "Simpan perubahan"
                  : "Buat Facility"}
            </Button>
          </div>
        </form>
      )}
    </Card>
  )
}
