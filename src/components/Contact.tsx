import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SectionHeader from "@/components/SectionHeader";
import { Reveal2D } from "@/components/Reveal2D";
import { useToast } from "@/hooks/use-toast";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "harriskhann164@gmail.com",
    href: "mailto:harriskhann164@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 317 0158305",
    href: "tel:+923170158305",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/hariskhan164",
    href: "https://www.linkedin.com/in/hariskhan164",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Rawalpindi, Pakistan",
  },
];

type SubmitStatus =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({ type: "idle" });
  const [botcheck, setBotcheck] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus({ type: "idle" });

    // Honeypot check
    if (botcheck) {
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      const msg = "Please fill in your name, email, and message.";
      setSubmitStatus({ type: "error", message: msg });
      toast({
        title: "Missing fields",
        description: msg,
        variant: "destructive",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      const msg = "Please enter a valid email address.";
      setSubmitStatus({ type: "error", message: msg });
      toast({
        title: "Invalid email",
        description: msg,
        variant: "destructive",
      });
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      const msg =
        "Email service is not configured yet (missing VITE_WEB3FORMS_ACCESS_KEY). You can still email me directly at harriskhann164@gmail.com.";
      setSubmitStatus({ type: "error", message: msg });
      toast({
        title: "Email service not configured",
        description: "Set VITE_WEB3FORMS_ACCESS_KEY in your environment variables.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          replyto: trimmedEmail,
          from_name: "Haris Nasir Khan Portfolio",
          subject: trimmedSubject || `Portfolio Inquiry from ${trimmedName}`,
          message: trimmedMessage,
          botcheck: false,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        const successMsg =
          "Thank you for reaching out. Your message has been sent and I'll reply within 24 hours.";
        setSubmitStatus({ type: "success", message: successMsg });
        toast({
          title: "Message Sent",
          description: successMsg,
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        const errorMsg =
          result.message ||
          "Could not deliver your message right now. Please try emailing harriskhann164@gmail.com directly.";
        setSubmitStatus({ type: "error", message: errorMsg });
        toast({
          title: "Submission failed",
          description: errorMsg,
          variant: "destructive",
        });
      }
    } catch {
      const errorMsg =
        "Network error while sending your message. Please try again or email harriskhann164@gmail.com directly.";
      setSubmitStatus({ type: "error", message: errorMsg });
      toast({
        title: "Network error",
        description: errorMsg,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (submitStatus.type !== "idle") {
      setSubmitStatus({ type: "idle" });
    }
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#e9edc9]/75 border-t border-[#ccd5ae] py-20 sm:py-24"
    >
      <div className="container mx-auto px-6 relative">
        <div className="mx-auto max-w-6xl">
          <Reveal2D className="mb-14">
            <SectionHeader
              eyebrow="Contact"
              title="Let's build a useful AI workflow"
              description="Reach out for AI automation, CRM integrations, RAG assistants, or applied ML work. Share the business process and the outcome you want to improve."
              icon={Mail}
            />
          </Reveal2D>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Contact Form */}
            <Reveal2D direction="left">
              <div className="rounded-2xl border border-[#ccd5ae] bg-[#fefae0]/95 p-6 sm:p-8 shadow-sm">
                <div className="mb-7">
                  <h3 className="font-display text-2xl font-bold text-[#2a261e]">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-sm text-[#706856]">
                    Typical response time · Within 24 hours
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Web3Forms anti-spam honeypot */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor="name"
                        className="mb-2 block text-xs font-semibold text-[#4d4739]"
                      >
                        Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="h-11 rounded-xl border-[#ccd5ae] bg-[#faedcd]/45 text-[#2a261e] placeholder:text-[#8f8672] focus-visible:border-[#d4a373] focus-visible:ring-[#d4a373]/30"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="email"
                        className="mb-2 block text-xs font-semibold text-[#4d4739]"
                      >
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="h-11 rounded-xl border-[#ccd5ae] bg-[#faedcd]/45 text-[#2a261e] placeholder:text-[#8f8672] focus-visible:border-[#d4a373] focus-visible:ring-[#d4a373]/30"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="subject"
                      className="mb-2 block text-xs font-semibold text-[#4d4739]"
                    >
                      Subject <span className="font-normal text-[#706856]">(Optional)</span>
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      className="h-11 rounded-xl border-[#ccd5ae] bg-[#faedcd]/45 text-[#2a261e] placeholder:text-[#8f8672] focus-visible:border-[#d4a373] focus-visible:ring-[#d4a373]/30"
                      placeholder="AI Automation, RAG Chatbot, CRM Workflow..."
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="message"
                      className="mb-2 block text-xs font-semibold text-[#4d4739]"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="min-h-[155px] rounded-xl border-[#ccd5ae] bg-[#faedcd]/45 text-[#2a261e] placeholder:text-[#8f8672] focus-visible:border-[#d4a373] focus-visible:ring-[#d4a373]/30 resize-none"
                      placeholder="Tell me about your process, stack, and the automation result you want..."
                    />
                  </div>

                  {submitStatus.type === "success" && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-xl border border-[#ccd5ae] bg-[#e9edc9] p-3.5 text-sm text-[#2a261e]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 flex-none text-[#5e6840]"
                        aria-hidden="true"
                      />
                      <span>{submitStatus.message}</span>
                    </div>
                  )}

                  {submitStatus.type === "error" && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-[#d4a373] bg-[#faedcd] p-3.5 text-sm text-[#4d4739]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 flex-none text-[#8d5b2d]"
                        aria-hidden="true"
                      />
                      <div>
                        <p>{submitStatus.message}</p>
                        <a
                          href={`mailto:harriskhann164@gmail.com?subject=${encodeURIComponent(
                            formData.subject || "AI Automation Project Inquiry"
                          )}&body=${encodeURIComponent(formData.message)}`}
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#8d5b2d] underline underline-offset-2 hover:text-[#2a261e]"
                        >
                          Open in email client instead
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="h-11 w-full rounded-xl bg-[#d4a373] font-semibold text-[#221d15] transition-all duration-200 hover:bg-[#c6915f]"
                    disabled={isSubmitting}
                    aria-live="polite"
                  >
                    {isSubmitting ? (
                      <>
                        <span
                          className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-[#221d15]/30 border-t-[#221d15]"
                          aria-hidden="true"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </Reveal2D>

            {/* Right Column */}
            <Reveal2D direction="right" className="space-y-4">
              <div className="grid gap-3">
                {contactMethods.map((method) => {
                  const inner = (
                    <div className="flex w-full items-center gap-4 rounded-xl border border-[#ccd5ae] bg-[#fefae0]/95 p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4a373]">
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-[#b7c391] bg-[#ccd5ae] text-[#2a261e]">
                        <method.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-[#706856]">
                          {method.label}
                        </span>
                        <span className="block break-words text-sm font-semibold text-[#2a261e]">
                          {method.value}
                        </span>
                      </span>
                      {method.href && (
                        <ArrowRight className="ml-auto h-4 w-4 text-[#8f8672] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#8d5b2d]" />
                      )}
                    </div>
                  );

                  return method.href ? (
                    <a
                      key={method.label}
                      href={method.href}
                      target={method.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        method.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group block"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={method.label} className="group block">
                      {inner}
                    </div>
                  );
                })}
              </div>

              {/* Collaboration Card */}
              <div className="rounded-2xl border border-[#d8caa8] bg-[#faedcd]/95 p-6 sm:p-7 shadow-sm">
                <p className="text-xs font-semibold text-[#8d5b2d] mb-2">
                  Collaboration Focus
                </p>
                <h3 className="font-display mb-2.5 text-xl font-bold text-[#2a261e]">
                  Best-fit engagements
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[#4d4739]">
                  AI customer support, RAG knowledge bases, multi-agent workflows,
                  CRM &amp; API automations, and computer vision model development.
                </p>
                <p className="mb-6 text-xs font-medium text-[#706856]">
                  Chatbots · RAG Systems · n8n Workflows · CRM Automation · Computer Vision
                </p>

                <Button
                  asChild
                  className="h-11 w-full rounded-xl bg-[#d4a373] font-semibold text-[#221d15] transition-all duration-200 hover:bg-[#c6915f]"
                >
                  <a href="mailto:harriskhann164@gmail.com?subject=AI%20Automation%20Project%20Inquiry">
                    Start a Project
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </Reveal2D>
          </div>
        </div>
      </div>

      {/* Quiet Footer */}
      <footer className="mt-16 border-t border-[#ccd5ae] pt-8 text-center text-xs text-[#706856]">
        <p>© {new Date().getFullYear()} Haris Nasir Khan · Rawalpindi</p>
      </footer>
    </section>
  );
};

export default Contact;