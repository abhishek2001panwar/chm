"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface FormState {
  fullName: string;
  role: string;
  phone: string;
  email: string;
  company: string;
  requirement: string;
}

const initialFormState: FormState = {
  fullName: "",
  role: "",
  phone: "",
  email: "",
  company: "",
  requirement: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white py-24 text-[#1D1D1F] sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Centered Apple-Grade Display Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
            <span>Initiate an RFQ</span>
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            Send your drawings.{" "}
            <span className="block text-[#6E6E73]">
              We will engineer the rest.
            </span>
          </h2>
        </motion.div>

        {/* Two-Column Split: Refined Direct Info (Left) + Minimalist Form Card (Right) */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Columns: Clean Apple Architectural Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5 lg:pt-2"
          >
            <div>
              <p className="text-base leading-relaxed text-[#6E6E73] sm:text-[1.05rem]">
                Share your technical drawings, tolerances, or batch build
                schedules. Our engineering desk responds within one business day.
              </p>

             
            </div>

            {/* Structured Minimalist Contact Directory */}
            <div className="mt-10 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              <div className="py-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86868B]">
                  Manufacturing Facility
                </span>
                <p className="mt-1.5 text-sm font-semibold text-[#1D1D1F]">
                  Cimotec Hydro Machines Private Limited
                </p>
                <p className="mt-0.5 text-sm text-[#6E6E73]">
                  Bangalore – 572111, Karnataka, India
                </p>
              </div>

              <div className="py-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86868B]">
                  Direct RFQs &amp; Drawings
                </span>
                <div className="mt-1.5 flex flex-col gap-1 text-sm font-medium text-[#1D1D1F]">
                  <a
                    href="mailto:info@cimotechydromachines.com"
                    className="w-fit transition-colors hover:text-[#2D4282]"
                  >
                    info@cimotechydromachines.com
                  </a>
                  <span className="text-[#6E6E73]">
                    Mon – Sat · 09:00 AM – 06:00 PM IST
                  </span>
                </div>
              </div>

              <div className="py-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86868B]">
                  Quality &amp; Compliance
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#1D1D1F]">
                  ISO 9001:2015 Certified · IQC / NABCB Accredited
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right 7 Columns: Light-Mode Apple Underline Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-slate-200/85 bg-[#F5F5F7] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.04)] sm:p-10 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex min-h-[380px] flex-col items-start justify-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2D4282] text-sm font-bold text-white">
                  ✓
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                  Inquiry Received
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#6E6E73]">
                  Thank you{form.fullName ? `, ${form.fullName}` : ""}. Our
                  engineering team has logged your request and will connect with
                  you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialFormState);
                  }}
                  className="mt-7 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1D1D1F] transition-colors hover:border-[#2D4282] hover:text-[#2D4282]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Row 1: Full Name + Role */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold tracking-wide text-[#1D1D1F]"
                    >
                      Full Name <span className="text-[#2D4282]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Rajesh Sharma"
                      className="mt-2 w-full border-b border-slate-300 bg-transparent pb-2.5 text-sm text-[#1D1D1F] placeholder-[#86868B]/70 transition-colors focus:border-[#2D4282] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="role"
                      className="block text-xs font-semibold tracking-wide text-[#1D1D1F]"
                    >
                      Role or Designation <span className="text-[#2D4282]">*</span>
                    </label>
                    <input
                      id="role"
                      name="role"
                      type="text"
                      required
                      value={form.role}
                      onChange={handleChange}
                      placeholder="Procurement / Project Lead"
                      className="mt-2 w-full border-b border-slate-300 bg-transparent pb-2.5 text-sm text-[#1D1D1F] placeholder-[#86868B]/70 transition-colors focus:border-[#2D4282] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 2: Phone + Email */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold tracking-wide text-[#1D1D1F]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="mt-2 w-full border-b border-slate-300 bg-transparent pb-2.5 text-sm text-[#1D1D1F] placeholder-[#86868B]/70 transition-colors focus:border-[#2D4282] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold tracking-wide text-[#1D1D1F]"
                    >
                      Work Email <span className="text-[#2D4282]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="mt-2 w-full border-b border-slate-300 bg-transparent pb-2.5 text-sm text-[#1D1D1F] placeholder-[#86868B]/70 transition-colors focus:border-[#2D4282] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 3: Company Name */}
                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs font-semibold tracking-wide text-[#1D1D1F]"
                  >
                    Company Name <span className="text-[#2D4282]">*</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Organization / OEM Name"
                    className="mt-2 w-full border-b border-slate-300 bg-transparent pb-2.5 text-sm text-[#1D1D1F] placeholder-[#86868B]/70 transition-colors focus:border-[#2D4282] focus:outline-none"
                  />
                </div>

                {/* Row 4: Requirement Scope */}
                <div>
                  <label
                    htmlFor="requirement"
                    className="block text-xs font-semibold tracking-wide text-[#1D1D1F]"
                  >
                    How Can We Help? <span className="text-[#2D4282]">*</span>
                  </label>
                  <select
                    id="requirement"
                    name="requirement"
                    required
                    value={form.requirement}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-slate-300 bg-transparent pb-2.5 text-sm text-[#1D1D1F] transition-colors focus:border-[#2D4282] focus:outline-none"
                  >
                    <option value="" disabled>
                      Select manufacturing scope
                    </option>
                    <option value="heavy-fabrication">
                      Heavy Machinery Parts &amp; Structural Fabrication
                    </option>
                    <option value="cnc-machining">
                      Precision CNC Milling &amp; Machining
                    </option>
                    <option value="plasma-cutting">
                      Robotic Plasma / Oxy-Acetylene Profile Cutting
                    </option>
                    <option value="prototype-batch">
                      Prototype Development to Batch Production
                    </option>
                    <option value="plant-visit">
                      Facility Audit / Engineering Consultation
                    </option>
                  </select>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#2D4282] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm transition-all duration-200 hover:bg-[#23356B] active:scale-[0.99]"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}