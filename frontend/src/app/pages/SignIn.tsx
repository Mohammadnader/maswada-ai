import { SignIn } from "@clerk/react"

function SignInPage() {
  return (<div className="flex items-center justify-center h-screen">
    <SignIn />
  </div>)
}

export { SignInPage };