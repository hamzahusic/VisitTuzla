import { EstablishmentForm } from '@/components/EstablishmentForm'

export default async function UpdateBlogPost({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  console.log('UpdateBlogPost ID:', id)

  return (
    <div className="container mx-auto px-4">
      <EstablishmentForm mode="update" />
    </div>
  )
}
