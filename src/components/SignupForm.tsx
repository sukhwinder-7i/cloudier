"use client"

import { useState } from "react"
import { useSignUp } from "@clerk/nextjs"

import React from 'react'
import z from "zod"
import { signupSchema } from "@/signupSchema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"

const SignupForm = () => {
  const router = useRouter()
  const { isLoaded, signUp, setActive } = useSignUp()
  const [verying, setVerying] = useState(false)
  const [submiting, setSubmiting] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)
  const [verificationCode, setVerificationCode] = useState("")
  const [verificationError, setVerificationError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
      passwordConfirmation: ""
    }
  })


  const onSubmit = async (data: z.infer<typeof signupSchema>) => {
    if (!isLoaded) return;

    setSubmiting(true)
    setAuthError(null)
    try {
      await signUp.create({
        emailAddress: data.email,
        password: data.password,
      })

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" })
      setVerying(true)
      
    } catch (error: any) {
      console.log("error", error)
      setAuthError(error.errors[0]?.longMessage || "error during signup, try again")
    } finally {
      setSubmiting(false)
    }
  }

  const handleVerificationSubmit = async (e: React.FocusEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!isLoaded) return;

    setSubmiting(true)
    setAuthError(null)

    try {
      const result = await signUp.attemptEmailAddressVerification ({
        code: verificationCode
      })
      console.log(result)

      if(result.status === 'complete') {
        await setActive({session: result.createdSessionId})
        router.push("./dashboard")

      } else {
        console.error("verification incomplete", result)
        setVerificationError("verification could not be complete")
      }

    } catch (error: any) {
      console.error("verification incomplete", error)
      setVerificationError(
        error.errors[0]?.message ||  "an error occured during verification"
      )
    } finally {
      setSubmiting(false)
    }
  }


   if(verying) {
    return <div>Verifying... otp enter field</div>
   }

  return (
    <div>Signup Form with email and password</div>
  )
}

export default SignupForm