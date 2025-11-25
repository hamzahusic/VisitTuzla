'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import {
  Search,
  Clock,
  Mail,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import ModalContainer from '@/components/ModalContainer'
import { useTranslation } from 'react-i18next'

interface UserData {
  id: string
  email: string
  img: string | null
  first_name: string
  last_name: string
  timedout_until: string | null
  role: string
}

const ITEMS_PER_PAGE = 6

function TimeoutUsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [users, setUsers] = useState<UserData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [timeoutDate, setTimeoutDate] = useState('')
  const [timeoutTime, setTimeoutTime] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useTranslation()


  const supabase = createClient()

  // Reset to first page when search changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  // Get minimum datetime (now)
  const getMinDateTime = useCallback(() => {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }, [])

  // Memoized fetch function
  const fetchUsers = useCallback(async () => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, email, first_name, img, last_name, timedout_until, role')
        .neq('role', 'admin')
        .order('first_name', { ascending: true })

      if (error) throw error

      setUsers(data || [])
    } catch (error) {
      console.error('Error fetching users:', error)
      alert('Failed to fetch users. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [supabase])

  // Fetch users only once on mount
  useEffect(() => {
    void fetchUsers()
  }, [fetchUsers])

  const handleTimeoutClick = useCallback((user: UserData) => {
    setSelectedUser(user)
    setShowModal(true)

    // Set default to 1 hour from now
    const oneHourLater = new Date(Date.now() + 60 * 60 * 1000)
    const date = oneHourLater.toISOString().split('T')[0]
    const time = oneHourLater.toTimeString().slice(0, 5)
    setTimeoutDate(date ?? '')
    setTimeoutTime(time)
  }, [])

  const handleSubmitTimeout = useCallback(async () => {
    if (!selectedUser || !timeoutDate || !timeoutTime) return

    const selectedDateTime = new Date(`${timeoutDate}T${timeoutTime}`)
    const now = new Date()

    if (selectedDateTime <= now) {
      alert('Please select a future date and time')
      return
    }

    setIsSubmitting(true)

    try {
      const { error } = await supabase
        .from('users')
        .update({ timedout_until: selectedDateTime.toISOString() })
        .eq('id', selectedUser.id)

      if (error) throw error

      // Update local state
      setUsers((prev) =>
        prev.map((user) =>
          user.id === selectedUser.id
            ? { ...user, timedout_until: selectedDateTime.toISOString() }
            : user
        )
      )

      setShowModal(false)
      setSelectedUser(null)
    } catch (error) {
      console.error('Error setting timeout:', error)
      alert('Failed to set timeout. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }, [selectedUser, timeoutDate, timeoutTime, supabase])

  const handleRemoveTimeout = useCallback(
    async (userId: string) => {
      if (!confirm('Remove timeout for this user?')) return

      setIsLoading(true)

      try {
        const { error } = await supabase
          .from('users')
          .update({ timedout_until: null })
          .eq('id', userId)

        if (error) throw error

        setUsers((prev) =>
          prev.map((user) =>
            user.id === userId ? { ...user, timedout_until: null } : user
          )
        )
      } catch (error) {
        console.error('Error removing timeout:', error)
        alert('Failed to remove timeout. Please try again.')
      } finally {
        setIsLoading(false)
      }
    },
    [supabase]
  )

  const closeModal = useCallback(() => {
    setShowModal(false)
    setSelectedUser(null)
  }, [])

  // Filter users based on search term
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchLower = searchTerm.toLowerCase()
      return (
        (user.first_name?.toLowerCase() || '').includes(searchLower) ||
        (user.last_name?.toLowerCase() || '').includes(searchLower) ||
        (user.email?.toLowerCase() || '').includes(searchLower)
      )
    })
  }, [searchTerm, users])

  // Calculate pagination
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentUsers = filteredUsers.slice(startIndex, endIndex)

  // Memoized utility functions
  const isTimedOut = useCallback((timedoutUntil: string | null) => {
    if (!timedoutUntil) return false
    return new Date(timedoutUntil) > new Date()
  }, [])

  const formatDateTime = useCallback((dateString: string | null) => {
    if (!dateString) return t('timeoutUsers.noTimeoutSet')
    return new Date(dateString).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">{t('timeoutUsers.title')}</h1>
        <p className="text-muted-foreground">{t('timeoutUsers.subtitle')}</p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
        <Input
          placeholder={t('timeoutUsers.search')}
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Results Info */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          {t('timeoutUsers.resultsShowing')} {currentUsers.length}{' '}
          {t('timeoutUsers.resultsOf')} {filteredUsers.length}{' '}
          {t('timeoutUsers.resultsUsers')}
          {searchTerm && ` for "${searchTerm}"`}
        </p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex h-48 w-full items-center justify-center">
          <div className="loader"></div>
        </div>
      )}

      {/* Users List */}
      {currentUsers.length > 0 && !isLoading ? (
        <div className="mb-8 space-y-4">
          {currentUsers.map((user) => (
            <Card key={user.id} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      {user.img ? (
                        <img
                          src={user?.img}
                          alt="User Avatar"
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      ) : (
                        <User className="h-8 w-8 rounded-full bg-muted p-1" />
                      )}
                      <span className="font-semibold">
                        {user.first_name} {user.last_name}
                      </span>
                      {isTimedOut(user.timedout_until) && (
                        <Badge variant="destructive">{t('timeoutUsers.timedOutBadge')}</Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span>{user.email}</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span
                        className={
                          isTimedOut(user.timedout_until)
                            ? 'font-medium text-destructive'
                            : 'text-muted-foreground'
                        }
                      >
                        {t('timeoutUsers.timeoutLabel')}: {formatDateTime(user.timedout_until)}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {isTimedOut(user.timedout_until) && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemoveTimeout(user.id)}
                      >
                        {t('timeoutUsers.removeTimeout')}
                      </Button>
                    )}
                    <Button 
                      className='dark:bg-black/100'
                      variant={
                        isTimedOut(user.timedout_until) ? 'outline' : 'default'
                      }
                      size="sm"
                      onClick={() => handleTimeoutClick(user)}
                    >
                      <Clock className="mr-2 h-4 w-4" />
                        {isTimedOut(user.timedout_until)
                        ? t('timeoutUsers.updateTimeout')
                        : t('timeoutUsers.setTimeout')}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : !isLoading && currentUsers.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-muted-foreground">{t('timeoutUsers.noUsersFound')}</p>
        </div>
      ) : null}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
            {t('timeoutUsers.paginationPrevious')}
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className={`w-10 ${
                  currentPage === page
                    ? 'font-semibold dark:bg-white dark:text-[#141e2b]'
                    : 'dark:text-white'
                }`}
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
             {t('timeoutUsers.paginationNext')}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Timeout Modal */}
      <ModalContainer
        modalState={showModal}
        closeModal={closeModal}
        modalTitle="Set User Timeout"
      >
        <div className="min-w-[300px] space-y-4 py-4">
          <p className="text-sm text-muted-foreground">
           {t('timeoutUsers.modalSetFor')}{' '}
            <span className="font-semibold">
              {selectedUser?.first_name} {selectedUser?.last_name}
            </span>
          </p>

          <div className="space-y-2">
            <Label htmlFor="timeout-date">{t('timeoutUsers.modalDate')}</Label>
            <Input
              id="timeout-date"
              type="date"
              value={timeoutDate}
              onChange={(e) => setTimeoutDate(e.target.value || '')}
              min={getMinDateTime()}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeout-time">{t('timeoutUsers.modalTime')}</Label>
            <Input
              id="timeout-time"
              type="time"
              value={timeoutTime}
              onChange={(e) => setTimeoutTime(e.target.value || '')}
              className="w-full"
            />
          </div>

          <div className="rounded-md bg-muted p-3">
            <p className="text-sm">
              {t('timeoutUsers.modalUntil')}{' '}
              <span className="font-semibold">
                {timeoutDate && timeoutTime
                  ? new Date(`${timeoutDate}T${timeoutTime}`).toLocaleString()
                  : t('timeoutUsers.modalSelectDateTime')}
              </span>
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={closeModal}
              disabled={isSubmitting}
            >
              {t('timeoutUsers.btnCancel')}
            </Button>
            <Button
              onClick={handleSubmitTimeout}
              disabled={!timeoutDate || !timeoutTime || isSubmitting}
            >
              {isSubmitting
                ? t('timeoutUsers.btnSetting')
                : t('timeoutUsers.btnSetTimeout')}            </Button>
          </div>
        </div>
      </ModalContainer>
    </div>
  )
}
export default TimeoutUsersPage
