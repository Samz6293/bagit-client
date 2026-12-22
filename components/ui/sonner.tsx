"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { BellIcon, CheckIcon, LoaderCircleIcon, XIcon } from "lucide-react"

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
        info: <BellIcon className="size-5" strokeWidth={2.6} />,
        close: <XIcon className="size-5" strokeWidth={3} />,
        loading: <LoaderCircleIcon className="size-6.5 animate-spin" strokeWidth={3} />,
      }}
      style={{ "--width": "400px" } as React.CSSProperties}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex flex-wrap w-full items-center gap-x-3.5 gap-y-0.5 rounded-2xl py-4 pr-4.5 pl-4 font-sans",
          content: "flex flex-1 flex-col gap-0.5",
          title: "text-lg leading-6 font-bold",
          description: "text-base leading-5.75 font-medium",
          icon: "flex size-9 shrink-0 items-center justify-center rounded-full",
          // Sonner puts the close button first; order-1 moves it to the right
          closeButton: "order-1 shrink-0 cursor-pointer hover:opacity-70",
          // "Try Again": order-2 + basis-full put it on its own line under the words, pl-12.5 lines it up with them
          actionButton: "order-2 basis-full pl-12.5 text-left text-base leading-6.5 font-bold underline cursor-pointer hover:opacity-70",
          success: "bg-success text-success-foreground [&_[data-icon]]:bg-success-foreground [&_[data-icon]]:text-success",
          // Busy: toast.loading(), for work that takes a moment, like uploading a photo
          loading: "border-line border-border bg-card text-foreground",
          // News: toast.info(), for something to know that isn't a problem, like leaving Stripe without paying
          info: "bg-sun text-sun-foreground [&_[data-icon]]:bg-sun-foreground [&_[data-icon]]:text-sun",
          error: "bg-destructive-soft text-destructive [&_[data-icon]]:bg-destructive [&_[data-icon]]:text-destructive-soft",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
