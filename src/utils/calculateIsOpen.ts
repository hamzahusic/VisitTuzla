export const isOpen = (time: string): boolean => {
  if (new Date().getHours() > new Date('1970-01-01T' + time).getHours()) {
    return false
  }
  return true
}
