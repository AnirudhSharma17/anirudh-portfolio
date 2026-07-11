"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personal } from "@/data/personal";

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const resumeAbsoluteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${personal.resumeUrl}`
      : personal.resumeUrl;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="grid w-full max-w-3xl grid-cols-1 gap-6 rounded-2xl border border-white/10 bg-[#0b0b12] p-6 shadow-2xl md:grid-cols-[1fr_240px]"
          >
            <div className="flex aspect-[8.5/11] w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] p-6 text-center">
              <p className="font-display text-lg font-semibold text-foreground">
                Resume Preview
              </p>
              <p className="mt-2 max-w-sm text-sm text-foreground/50">
                Drop <code className="text-foreground/70">resume.pdf</code> into{" "}
                <code className="text-foreground/70">/public</code> to render an
                inline preview here and enable the download and QR links below.
              </p>
            </div>
            <div className="flex flex-col items-center justify-between gap-6">
              <div className="flex flex-col items-center gap-3">
                <div className="rounded-xl bg-white p-3">
                  <QRCodeSVG value={resumeAbsoluteUrl} size={140} />
                </div>
                <p className="text-center text-xs text-foreground/40">
                  Scan to open resume on your phone
                </p>
              </div>
              <div className="flex w-full flex-col gap-2">
                <a href={personal.resumeUrl} download className="w-full">
                  <Button className="w-full" variant="primary">
                    <Download size={16} /> Download PDF
                  </Button>
                </a>
                <Button variant="secondary" className="w-full" onClick={onClose}>
                  Close
                </Button>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close resume preview"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-foreground/60 hover:text-foreground"
            >
              <X size={16} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
