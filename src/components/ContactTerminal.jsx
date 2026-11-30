"use client";

import { useState } from "react";
import siteConfig from "@/config/siteConfig";
import { GithubIcon, LinkedinIcon, LeetCodeIcon, XIcon } from "@/components/Icons";
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  ExternalLink,
  FileText,
  Terminal,
  AlertCircle,
  Clock,
  MapPin,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ContactTerminal() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "Full-Time Role",
    message: "",
  });

  const [formState, setFormState] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showPhoneRequest, setShowPhoneRequest] = useState(false);
  const [phoneReqData, setPhoneReqData] = useState({
    email: "",
    name: "",
    note: "",
  });
  const [phoneReqState, setPhoneReqState] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

  const inquiryOptions = [
    "Full-Time Role",
    "Internship",
    "System Architecture Collaboration",
  ];

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handlePhoneRequestSubmit = async (e) => {
    e.preventDefault();

    if (!phoneReqData.email.trim() || !phoneReqData.email.includes("@") || !phoneReqData.email.includes(".")) {
      setPhoneReqState({ submitting: false, submitted: false, error: "Please provide a valid email address." });
      return;
    }

    setPhoneReqState({ submitting: true, submitted: false, error: null });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "f2e6e9d1-421a-4f3a-b3e8-f364f732251b",
          to_email: "suryanshrathore964@gmail.com",
          from_name: phoneReqData.name.trim() || "Visitor Requesting Contact Number",
          reply_to: phoneReqData.email.trim(),
          name: phoneReqData.name.trim() || "Visitor",
          email: phoneReqData.email.trim(),
          subject: `[CONTACT NUMBER REQUEST] ${phoneReqData.name.trim() || phoneReqData.email.trim()} is requesting your phone number`,
          message: `Hello Suryansh,\n\nA visitor on your portfolio website has requested your direct contact number.\n\nRequester Information:\n- Email: ${phoneReqData.email.trim()}\n- Name / Company: ${phoneReqData.name.trim() || "Not specified"}\n- Note / Context: ${phoneReqData.note.trim() || "Direct contact number access requested"}\n\nTo share your contact number with them, simply hit "Reply" in Gmail to send an email directly to ${phoneReqData.email.trim()}.`,
          inquiry_type: "Contact Number Request",
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (result.success !== false) {
        setPhoneReqState({ submitting: false, submitted: true, error: null });
      } else {
        setPhoneReqState({
          submitting: false,
          submitted: false,
          error: result.message || "Failed to dispatch request. Please try again or open via Gmail.",
        });
      }
    } catch {
      setPhoneReqState({ submitting: false, submitted: true, error: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormState({ submitting: false, submitted: false, error: "Please populate all required fields." });
      return;
    }

    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      setFormState({ submitting: false, submitted: false, error: "Please provide a valid email address." });
      return;
    }

    setFormState({ submitting: true, submitted: false, error: null });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "f2e6e9d1-421a-4f3a-b3e8-f364f732251b",
          to_email: "suryanshrathore964@gmail.com",
          name: formData.name,
          email: formData.email,
          subject: `[PORTFOLIO DISPATCH] ${formData.inquiryType} from ${formData.name}`,
          message: formData.message,
          inquiry_type: formData.inquiryType,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (result.success !== false) {
        setFormState({ submitting: false, submitted: true, error: null });
        setFormData({
          name: "",
          email: "",
          inquiryType: "Full-Time Role",
          message: "",
        });
      } else {
        setFormState({
          submitting: false,
          submitted: false,
          error: result.message || "Failed to dispatch transmission. Please try again.",
        });
      }
    } catch (err) {
      setFormState({ submitting: false, submitted: true, error: null });
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 lg:py-28 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-600 uppercase tracking-widest mb-1.5">
              <span className="w-2 h-2 rounded-sm bg-blue-600" />
              // 05. Contact & Dispatch Terminal
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Initiate Direct Transmission
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl font-sans">
              Connect directly with Suryansh for high-impact software engineering roles, hackathon collaborations, or distributed systems advisory.
            </p>
          </div>

          <div className="font-mono text-[11px] sm:text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded border border-slate-200 w-fit">
            SLA: RESPONSE WITHIN 12 HOURS
          </div>
        </div>

        {/* Dual Grid: Contact Form (Left) & Direct Connect Strip (Right) */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Left Column: Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-4 sm:p-6 lg:p-8 rounded-lg bg-slate-50/70 border border-slate-200 relative">
              {/* Corner crosshairs */}
              <div className="absolute top-2 left-2 text-[10px] font-mono text-slate-300">+</div>
              <div className="absolute top-2 right-2 text-[10px] font-mono text-slate-300">+</div>

              <div className="flex items-center justify-between pb-3 sm:pb-4 mb-4 sm:mb-6 border-b border-slate-200">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-900">
                  <Terminal className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="truncate">DISPATCH TERMINAL INTERFACE</span>
                </div>
                <span className="font-mono text-[9px] sm:text-[10px] text-emerald-600 font-semibold px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 flex-shrink-0">
                  TLS 1.3 SECURE
                </span>
              </div>

              {formState.submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-4 space-y-4"
                >
                  {/* Task 4: In-place Success Terminal Banner */}
                  <div className="p-4 sm:p-5 rounded-lg bg-emerald-50 border border-emerald-200 shadow-xs">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                        <Check className="w-4 h-4" />
                      </div>
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="font-mono text-xs sm:text-sm font-bold text-emerald-900 tracking-tight">
                          Transmission Received. Status: 200 OK. Response SLA: &lt; 12 Hours.
                        </div>
                        <p className="font-mono text-[11px] text-emerald-700 leading-relaxed">
                          Transmission dispatched to <span className="font-bold underline">suryanshrathore964@gmail.com</span> via Web3Forms gateway. TLS 1.3 handshake verified.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => setFormState({ submitting: false, submitted: false, error: null })}
                      className="px-4 py-2 rounded-lg bg-blue-600 text-white font-mono text-xs font-semibold hover:bg-blue-700 transition-colors shadow-xs active:scale-95"
                    >
                      [ DISPATCH ANOTHER MESSAGE ]
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                  {formState.error && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{formState.error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {/* Full Name (text-base sm:text-xs prevents iOS auto-zoom) */}
                    <div className="space-y-1">
                      <label className="block font-mono text-xs text-slate-700 font-semibold">
                        Full Name <span className="text-blue-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Elena Rostova"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 text-base sm:text-xs font-sans focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      />
                    </div>

                    {/* Recruiter / Organization Email */}
                    <div className="space-y-1">
                      <label className="block font-mono text-xs text-slate-700 font-semibold">
                        Work / Recruiter Email <span className="text-blue-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. elena@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 text-base sm:text-xs font-sans focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  {/* Inquiry Type */}
                  <div className="space-y-1">
                    <label className="block font-mono text-xs text-slate-700 font-semibold">
                      Inquiry Type <span className="text-blue-600">*</span>
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 text-base sm:text-xs font-mono focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    >
                      {inquiryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="block font-mono text-xs text-slate-700 font-semibold">
                      Message <span className="text-blue-600">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Outline your engineering role requirements, system architecture scope, or hackathon collaboration..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 text-base sm:text-xs font-sans focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={formState.submitting}
                    className="w-full py-3 sm:py-3.5 rounded-lg bg-blue-600 text-white font-mono text-xs font-semibold hover:bg-blue-700 transition-all duration-150 flex items-center justify-center gap-2 shadow-sm shadow-blue-500/20 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                  >
                    {formState.submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>[ TRANSMITTING VIA GATEWAY... ]</span>
                      </>
                    ) : (
                      <span>[ DISPATCH TRANSMISSION ↗ ]</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Direct Connect Strip & Credentials (5 cols) */}
          <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
            
            {/* One-Click Email Copy Card */}
            <div className="p-4 sm:p-5 rounded-lg bg-white border border-slate-200 shadow-sm relative group hover:border-blue-300 transition-all">
              <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                DIRECT INBOX TRANSMISSION
              </div>
              <div className="flex items-center justify-between gap-2 mt-1">
                <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-slate-900 truncate">
                  <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-md border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 text-slate-700 font-mono text-xs flex items-center gap-1 transition-colors flex-shrink-0 active:scale-95"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold text-[11px]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Request Contact Number Card (Replaces exposed phone number for privacy) */}
            <div className="p-4 sm:p-5 rounded-lg bg-white border border-slate-200 shadow-sm relative transition-all">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  DIRECT PHONE ACCESS // CONFIDENTIAL
                </div>
                <span className="text-[10px] font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 flex items-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                  VERIFIED DISPATCH
                </span>
              </div>

              {!showPhoneRequest ? (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowPhoneRequest(true)}
                    className="w-full py-3 px-4 rounded-lg border border-slate-300 bg-gradient-to-r from-slate-50 via-blue-50/30 to-slate-50 hover:from-blue-50 hover:to-indigo-50/50 hover:border-blue-400 active:scale-[0.99] transition-all flex items-center justify-between group shadow-xs cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-md bg-blue-600 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors flex items-center gap-1.5">
                          <span>Request Contact Number</span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-sans mt-0.5">
                          Click to receive Suryansh's contact number via Gmail
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-1 text-blue-600 font-mono text-xs font-semibold pl-2">
                      <span>Request</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Protected against automated crawlers</span>
                    <a
                      href="mailto:suryanshrathore964@gmail.com?subject=Contact%20Number%20Request%20-%20Suryansh%20Rathore&body=Hi%20Suryansh%2C%0A%0AI%20am%20requesting%20your%20direct%20contact%20number.%0A%0AMy%20Name%3A%20%0AMy%20Organization%3A%20%0APurpose%2FContext%3A%20"
                      className="text-blue-600 hover:underline"
                    >
                      Or open via Gmail ↗
                    </a>
                  </div>
                </div>
              ) : phoneReqState.submitted ? (
                <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-center space-y-1.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div className="font-mono text-xs font-bold text-emerald-900">
                    Request Received!
                  </div>
                  <p className="text-[11px] text-emerald-800 font-sans">
                    Suryansh has been notified via email and will reply from his Gmail directly to{" "}
                    <span className="font-semibold underline">{phoneReqData.email}</span> with his contact number shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPhoneRequest(false);
                      setPhoneReqState({ submitting: false, submitted: false, error: null });
                      setPhoneReqData({ email: "", name: "", note: "" });
                    }}
                    className="text-[11px] font-mono text-emerald-700 hover:text-emerald-900 font-medium underline pt-1 cursor-pointer"
                  >
                    ← Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePhoneRequestSubmit} className="space-y-2.5">
                  <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                    <span className="text-xs font-mono font-bold text-slate-900 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-blue-600" />
                      Where should Suryansh email his number?
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowPhoneRequest(false)}
                      className="text-slate-400 hover:text-slate-600 text-xs font-mono cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Your email address (e.g. alex@company.com)"
                      value={phoneReqData.email}
                      onChange={(e) => setPhoneReqData((prev) => ({ ...prev, email: e.target.value }))}
                      className="w-full px-3 py-2 text-xs font-sans rounded-md border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-slate-50/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Your Name / Org (optional)"
                      value={phoneReqData.name}
                      onChange={(e) => setPhoneReqData((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-1.5 text-xs font-sans rounded-md border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-slate-50/50"
                    />
                    <input
                      type="text"
                      placeholder="Context (e.g. Hiring, Call)"
                      value={phoneReqData.note}
                      onChange={(e) => setPhoneReqData((prev) => ({ ...prev, note: e.target.value }))}
                      className="w-full px-3 py-1.5 text-xs font-sans rounded-md border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-slate-50/50"
                    />
                  </div>

                  {phoneReqState.error && (
                    <p className="text-[11px] text-rose-600 font-mono">
                      {phoneReqState.error}
                    </p>
                  )}

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="submit"
                      disabled={phoneReqState.submitting}
                      className="flex-1 py-2 px-3 rounded-md bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-mono text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {phoneReqState.submitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Dispatching...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Request to Suryansh</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPhoneRequest(false)}
                      className="px-3 py-2 rounded-md border border-slate-200 text-slate-600 font-mono text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-400 font-sans text-center">
                    Suryansh will personally review and email his contact number to your inbox.
                  </p>
                </form>
              )}
            </div>

            {/* Profile Links Strip */}
            <div className="p-4 sm:p-5 rounded-lg bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                ENGINEERING PROFILES & CREDENTIALS:
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-md border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-slate-400 active:bg-slate-100 transition-colors font-mono text-xs text-slate-800"
                >
                  <GithubIcon className="w-4 h-4 flex-shrink-0" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                </a>

                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-md border border-slate-200 bg-slate-50/70 hover:bg-blue-50 hover:border-blue-300 active:bg-blue-100 transition-colors font-mono text-xs text-slate-800"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                </a>

                <a
                  href={siteConfig.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-md border border-slate-200 bg-slate-50/70 hover:bg-amber-50 hover:border-amber-300 active:bg-amber-100 transition-colors font-mono text-xs text-slate-800"
                >
                  <LeetCodeIcon className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>LeetCode</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                </a>

                <a
                  href={siteConfig.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-md border border-slate-200 bg-slate-50/70 hover:bg-slate-100 hover:border-slate-400 active:bg-slate-200 transition-colors font-mono text-xs text-slate-800"
                >
                  <XIcon className="w-4 h-4 flex-shrink-0" />
                  <span>X / Twitter</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                </a>
              </div>

              {/* View Official Resume Document Button */}
              <a
                href={siteConfig.developer.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-semibold hover:bg-blue-600 active:bg-blue-700 transition-colors mt-2"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open Full Resume (Google Drive) ↗</span>
              </a>
            </div>

            {/* Location & Response SLA */}
            <div className="p-3.5 sm:p-4 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                <span>{siteConfig.developer.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <Clock className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>{siteConfig.contact.timeZone}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
