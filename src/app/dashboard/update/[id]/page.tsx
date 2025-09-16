import { EstablishmentForm } from '@/components/EstablishmentForm'

export default function UpdateBlogPost({
  params,
}: {
  params: { id: string }
}) {
  const { id } = params

  console.log('UpdateBlogPost ID:', id)

  return (
    <div className="container mx-auto px-4">
      <EstablishmentForm mode="update" establishmentId={id}/>
    </div>
  )
}
