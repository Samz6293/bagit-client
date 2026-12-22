"use client";
import { MotionConfig } from "motion/react";

// reducedMotion "user": people who turned on "reduce motion" on their device get no movement, only the end state
export default function MotionProvider({ children }: { children: React.ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
