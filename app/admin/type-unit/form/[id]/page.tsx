import { TypeUnitForm } from "../type-form";

type EditTypeUnitPageProps = {
    params: Promise<{ id: string }>
}

export const instant = false

export default async function EditTypeUnitPage({ params }: EditTypeUnitPageProps) {
    const { id } = await params

    return <TypeUnitForm idUnitType={id} />
}
