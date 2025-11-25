import TextForgot from '@/components/textForgot'
import ForgotForm from '@/components/formForgot'
import BackToLoginLink from '@/components/backToLogin'

const ForgotPassword = () => {
  return (
    <div className="mt-0 flex h-screen flex-col items-center justify-center pt-0">
      {/* Glavni centrirani sadržaj */}
      <div className="flex w-full max-w-md flex-col items-center space-y-6 px-4">
        <TextForgot />

        <ForgotForm />

        <BackToLoginLink />
      </div>
    </div>
  )
}

export default ForgotPassword
