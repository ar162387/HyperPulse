"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

export default function SubmitAppForm() {
    const [state, handleSubmit] = useForm("mnjjaqpr");
    const [platform, setPlatform] = useState("");
    const [category, setCategory] = useState("");

    if (state.succeeded) {
        return (
            <section className="relative bg-[#0a0a0a] py-20 lg:py-32 border-t border-white/5 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute bottom-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute bottom-[-30%] left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-purple-900/30 rounded-full blur-[120px] mix-blend-screen" />
                    <div className="absolute bottom-[-10%] left-[5%] w-[600px] h-[600px] bg-[#0066FF]/20 rounded-full blur-[120px] mix-blend-screen" />
                    <div className="absolute bottom-[-10%] right-[5%] w-[600px] h-[600px] bg-[#00D4FF]/20 rounded-full blur-[120px] mix-blend-screen" />
                </div>

                <div className="container relative z-10 mx-auto px-6">
                    <div className="max-w-2xl mx-auto p-12 bg-[#1a1a2e] border border-white/10 rounded-2xl text-center">
                        <div className="w-16 h-16 bg-[#00D4FF]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-[#00D4FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">Application Received!</h2>
                        <p className="text-[#888888] text-lg leading-relaxed">
                            Thanks for submitting your app. Our team will review your application and get back to you within 48 hours.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="submit-app" className="relative bg-[#0a0a0a] py-20 lg:py-32 border-t border-white/5 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute bottom-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute bottom-[-30%] left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-purple-900/30 rounded-full blur-[120px] mix-blend-screen" />
                <div className="absolute bottom-[-10%] left-[5%] w-[600px] h-[600px] bg-[#0066FF]/20 rounded-full blur-[120px] mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[5%] w-[600px] h-[600px] bg-[#00D4FF]/20 rounded-full blur-[120px] mix-blend-screen" />
            </div>

            <div className="container relative z-10 mx-auto px-6">
                <div className="max-w-5xl mx-auto p-8 md:p-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
                        Submit your app
                    </h2>
                    <p className="text-[#888888] text-center mb-12 max-w-2xl mx-auto">
                        Tell us about your product and goals. We&apos;ll review your submission and get back to you within 48 hours.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Section 1: Contact & Company Info */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-white/90 border-l-4 border-[#0066FF] pl-3">Company Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    id="company_name"
                                    name="company_name"
                                    type="text"
                                    placeholder="Studio / Company Name *"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all"
                                    required
                                />
                                <input
                                    id="team_size"
                                    name="team_size"
                                    type="number"
                                    placeholder="Team Size *"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all"
                                    required
                                />
                                <input
                                    id="first_name"
                                    name="first_name"
                                    type="text"
                                    placeholder="First Name *"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all"
                                    required
                                />
                                <input
                                    id="last_name"
                                    name="last_name"
                                    type="text"
                                    placeholder="Last Name *"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all"
                                    required
                                />
                                <div className="space-y-1">
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="Email Address *"
                                        className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all"
                                        required
                                    />
                                    <ValidationError prefix="Email" field="email" errors={state.errors} className="px-2 text-red-500 text-xs mt-1" />
                                </div>

                                <input
                                    id="country"
                                    name="country"
                                    type="text"
                                    placeholder="Country / Region *"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* Section 2: App Details */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-white/90 border-l-4 border-[#0066FF] pl-3">App Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    id="app_link"
                                    name="app_link"
                                    type="text"
                                    placeholder="App Link (Store or Web) *"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all"
                                    required
                                />
                                <input
                                    id="flagship_app_link"
                                    name="flagship_app_link"
                                    type="text"
                                    placeholder="Link to Best / Flagship App (Optional)"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all"
                                />
                                <div className="relative">
                                    <select
                                        id="platform"
                                        name="platform"
                                        className={`w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 transition-all appearance-none focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] ${platform ? "text-white" : "text-[#666666]"}`}
                                        required
                                        value={platform}
                                        onChange={(e) => setPlatform(e.target.value)}
                                    >
                                        <option value="" disabled>Primary Platform *</option>
                                        <option value="ios">iOS</option>
                                        <option value="android">Android</option>
                                        <option value="web">Web</option>
                                        <option value="cross-platform">Cross-platform</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#666666]">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="relative">
                                    <select
                                        id="category"
                                        name="category"
                                        className={`w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 transition-all appearance-none focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] ${category ? "text-white" : "text-[#666666]"}`}
                                        required
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                    >
                                        <option value="" disabled>App Category *</option>
                                        <option value="productivity">Productivity</option>
                                        <option value="utilities">Utilities</option>
                                        <option value="tools">Tools</option>
                                        <option value="entertainment">Entertainment</option>
                                        <option value="finance">Finance</option>
                                        <option value="education">Education</option>
                                        <option value="health">Health & Fitness</option>
                                        <option value="games">Games</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#666666]">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                                <input
                                    id="developer_account"
                                    name="developer_account"
                                    type="text"
                                    placeholder="Developer Account Link (Optional)"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all md:col-span-2"
                                />
                            </div>
                        </div>

                        {/* Section 3: Deep Dive */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-white/90 border-l-4 border-[#0066FF] pl-3">Deep Dive</h3>
                            <div className="space-y-4">
                                <textarea
                                    id="metrics"
                                    name="metrics"
                                    rows={3}
                                    placeholder="Current Key Metrics (Downloads, DAU, Revenue Range, etc.) (Optional)"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all resize-none"
                                />
                                <textarea
                                    id="goals"
                                    name="goals"
                                    rows={3}
                                    placeholder="What brings you here? (Publishing, UA, Funding, Analytics, etc.) *"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all resize-none"
                                    required
                                />
                                <textarea
                                    id="notes"
                                    name="notes"
                                    rows={3}
                                    placeholder="Additional Notes or Special Requirements (Optional)"
                                    className="w-full bg-[#1a1a2e] border border-white/5 rounded-lg px-4 py-3 text-white placeholder-[#666666] focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-all resize-none"
                                />
                            </div>
                        </div>

                        {/* Privacy Checkbox */}
                        <div className="space-y-2 mt-6">
                            <div className="flex items-start gap-3">
                                <input
                                    type="checkbox"
                                    id="privacy"
                                    name="privacy_consent"
                                    className="mt-1 w-5 h-5 rounded border-white/20 bg-[#1a1a2e] text-[#0066FF] focus:ring-[#0066FF] focus:ring-offset-0 cursor-pointer"
                                    required
                                />
                                <label htmlFor="privacy" className="text-[#888888] text-sm cursor-pointer select-none leading-tight">
                                    I agree to the processing of personal data in accordance with the <a href="#" className="text-white hover:underline font-medium">Privacy Policy</a>
                                </label>
                            </div>
                            <ValidationError prefix="Privacy Consent" field="privacy_consent" errors={state.errors} className="px-2 text-red-500 text-xs mt-1" />
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-center pt-4">
                            <button
                                type="submit"
                                disabled={state.submitting}
                                className="btn-primary min-w-[240px] py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {state.submitting ? "Sending..." : "Submit Application"}
                            </button>
                        </div>

                        {/* General Form Error */}
                        {state.errors && (
                            <div className="text-center text-red-500 mt-2">
                                There was an error submitting the form. Please try again.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
