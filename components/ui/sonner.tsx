"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CheckIcon, XIcon } from "lucide-react"

// Bagit: unstyled drops Sonner's own look, so the colours come from our tokens and follow the theme
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      position="bottom-center"
      offset={32}
      mobileOffset={20}
      closeButton
      icons={{
        success: <CheckIcon className="size-5" strokeWidth={3.5} />,
        error: <span className="text-2xl leading-none font-extrabold">!</span>,
        close: <XIcon className="size-5" strokeWidth={3} />,
      }}
      style={{ "--width": "400px" } as React.CSSProperties}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-full items-center gap-3.5 rounded-2xl py-4 pr-4.5 pl-4 font-sans",
          content: "flex flex-1 flex-col gap-0.5",
          title: "text-lg leading-6 font-bold",
          description: "text-base leading-5.75 font-medium",
          icon: "flex size-9 shrink-0 items-center justify-center rounded-full",
          // Sonner puts the close button first; order-last moves it to the right
          closeButton: "order-last shrink-0 cursor-pointer hover:opacity-70",
          success: "bg-success text-success-foreground [&_[data-icon]]:bg-success-foreground [&_[data-icon]]:text-success",
          error: "bg-destructive-soft text-destructive [&_[data-icon]]:bg-destructive [&_[data-icon]]:text-destructive-soft",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
