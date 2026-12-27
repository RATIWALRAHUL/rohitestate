"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        background: "#071525",
      }}
    >
      <motion.img
        src="/images/logo-light.png"
        alt=""
        aria-hidden
        style={{ height: 40, width: "auto" }}
        initial={{ opacity: 0.4, scale: 0.92 }}
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.92, 1, 0.92] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        style={{
          width: 120,
          height: 2,
          background: "rgba(248,233,168,0.15)",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{ height: "100%", width: "40%", background: "#F8E9A8", borderRadius: 999 }}
          animate={{ x: ["-100%", "250%"] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
