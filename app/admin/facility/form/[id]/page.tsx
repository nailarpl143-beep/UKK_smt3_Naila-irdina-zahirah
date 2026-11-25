import { FacilityForm } from "../facility-form";

type EditFacilityPageProps = {
    params: Promise<{ id: string }>
}

export const instant = false

export default async function EditFacilityPage({ params }: EditFacilityPageProps) {
    const { id } = await params

    return <FacilityForm kodeFacility={id} />
}