import { EstablishmentsPage } from '@/components/EstablismentsAdminPage'

const AdminPanel = () => {
  return (
    <div className="container mx-auto px-4">
      <h1 className="mb-4 text-2xl font-bold">All Establishments</h1>
      <EstablishmentsPage />
    </div>
  )
}

export default AdminPanel
