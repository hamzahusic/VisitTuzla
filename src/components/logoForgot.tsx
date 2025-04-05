import Image from 'next/image'
import LogoLight from '@/assets/icons/logo_text_black.png'
import LogoDark from '@/assets/icons/welcome_logo.png'

const Logo = () => {
  return (
    <div className="ml-16 md:ml-0">
      {/* Light mode logo */}
      <Image
        src={LogoLight}
        alt="Logo"
        width={270}
        height={50}
        className="block dark:hidden"
      />

      {/* Dark mode logo */}
      <Image
        src={LogoDark}
        alt="Logo (dark mode)"
        width={270}
        height={50}
        className="hidden dark:block"
      />
    </div>
  )
}

export default Logo
