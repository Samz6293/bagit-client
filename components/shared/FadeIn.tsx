"use client";
import { motion } from "motion/react";

// a section that fades in and rises 24px the first time it scrolls into view
// whileInView: Motion plays the animation when the element enters the screen; once: only the first time
// amount: how much of it must be on screen first (15%), so tall sections start early enough
export default function FadeIn({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: "easeOut" }}>
            {children}
        </motion.div>
    )
}
