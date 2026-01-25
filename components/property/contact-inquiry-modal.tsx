"use client"

import { useState } from "react"
import { Phone, Loader2, CheckCircle2 } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ContactInquiryModalProps {
    propertyId?: string
    propertyTitle?: string
    propertySlug?: string
    trigger?: React.ReactNode
}

export function ContactInquiryModal({
    propertyId,
    propertyTitle,
    propertySlug,
    trigger,
}: ContactInquiryModalProps) {
    const [open, setOpen] = useState(false)
    const [name, setName] = useState("")
    const [mobile, setMobile] = useState("")
    const [errors, setErrors] = useState<{ name?: string; mobile?: string }>({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const validateForm = () => {
        const newErrors: { name?: string; mobile?: string } = {}

        if (!name.trim() || name.trim().length < 2) {
            newErrors.name = "Please enter your name (at least 2 characters)"
        }

        const mobileRegex = /^[6-9]\d{9}$/
        if (!mobile.trim()) {
            newErrors.mobile = "Please enter your mobile number"
        } else if (!mobileRegex.test(mobile.trim())) {
            newErrors.mobile = "Please enter a valid 10-digit mobile number"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) return

        setIsSubmitting(true)
        setErrors({})

        try {
            const response = await fetch("/api/contact-inquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name.trim(),
                    mobile: mobile.trim(),
                    propertyId,
                    propertyTitle,
                    propertySlug,
                }),
            })

            const data = await response.json()

            if (data.success) {
                // Trigger Google Ads Conversion
                if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
                    try {
                        (window as any).gtag_report_conversion();
                        console.log('[Google Ads] Conversion reported');
                    } catch (err) {
                        console.error('[Google Ads] Failed to report conversion:', err);
                    }
                }

                setIsSuccess(true)
                // Reset and close after 2 seconds
                setTimeout(() => {
                    setOpen(false)
                    setName("")
                    setMobile("")
                    setIsSuccess(false)
                }, 2000)
            } else {
                if (data.details) {
                    const newErrors: { name?: string; mobile?: string } = {}
                    data.details.forEach((err: { field: string; message: string }) => {
                        if (err.field === "name") newErrors.name = err.message
                        if (err.field === "mobile") newErrors.mobile = err.message
                    })
                    setErrors(newErrors)
                } else {
                    setErrors({ mobile: data.error || "Something went wrong. Please try again." })
                }
            }
        } catch (error) {
            setErrors({ mobile: "Network error. Please try again." })
        } finally {
            setIsSubmitting(false)
        }
    }

    const defaultTrigger = (
        <button className="btn-shine-wrapper">
            <span className="btn-shine">Lets Connect - Click Here !</span>

            <style jsx>{`
                .btn-shine-wrapper {
                    background: transparent;
                    border: 1px solid #D89E28;
                    border-radius: 9999px;
                    cursor: pointer;
                    padding: 0;
                    transition: all 0.3s ease;
                }
                
                .btn-shine-wrapper:hover {
                    border-color: #fff;
                    box-shadow: 0 0 15px rgba(216, 158, 40, 0.4);
                }
                
                .btn-shine {
                    padding: 12px 32px;
                    color: #fff;
                    background: linear-gradient(to right, #D89E28 0, #fff 10%, #C28E23 20%);
                    background-position: 0;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    animation: shine 3s infinite linear;
                    animation-fill-mode: forwards;
                    font-weight: 600;
                    font-size: 14px;
                    text-decoration: none;
                    white-space: nowrap;
                }
                
                @keyframes shine {
                    0% {
                        background-position: 0;
                    }
                    60% {
                        background-position: 180px;
                    }
                    100% {
                        background-position: 180px;
                    }
                }
            `}</style>
        </button>
    )

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger || defaultTrigger}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-[#2d2d2d]">Contact Us</DialogTitle>
                    <DialogDescription>
                        Share your details and we&apos;ll get back to you shortly.
                    </DialogDescription>
                </DialogHeader>

                {isSuccess ? (
                    <div className="flex flex-col items-center justify-center py-8 gap-4">
                        <CheckCircle2 className="h-12 w-12 text-green-500" />
                        <p className="text-center text-green-700 font-medium">
                            Thank you! We&apos;ll contact you soon.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm font-light text-gray-700">
                                Name <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={errors.name ? "border-red-500" : ""}
                                disabled={isSubmitting}
                            />
                            {errors.name && (
                                <p className="text-xs text-red-500">{errors.name}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="mobile" className="text-sm font-light text-gray-700">
                                Mobile Number <span className="text-red-500">*</span>
                            </Label>
                            <div className="flex">
                                <span className="inline-flex items-center px-3 text-sm text-gray-600 bg-gray-100 border border-r-0 border-gray-300 rounded-l-md">
                                    +91
                                </span>
                                <Input
                                    id="mobile"
                                    type="tel"
                                    placeholder="Enter 10 digit mobile number"
                                    value={mobile}
                                    onChange={(e) => {
                                        // Only allow digits, max 10
                                        const value = e.target.value.replace(/\D/g, "").slice(0, 10)
                                        setMobile(value)
                                    }}
                                    className={`rounded-l-none ${errors.mobile ? "border-red-500" : ""}`}
                                    disabled={isSubmitting}
                                />
                            </div>
                            {errors.mobile && (
                                <p className="text-xs text-red-500">{errors.mobile}</p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-[#D89E28] hover:bg-[#C28E23] text-white"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                "Submit"
                            )}
                        </Button>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    )
}
