import { EstablishmentForm } from '@/components/EstablishmentForm'

export default async function UpdateBlogPost({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div className="container mx-auto px-4">
      <h1 className="mb-4 text-2xl font-bold">Update Establishment</h1>
      <EstablishmentForm mode="update" />
    </div>
  )
}
