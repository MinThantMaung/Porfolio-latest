import { ArrowUpRight, FileText, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  message: z.string().trim().min(10, "Please enter at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const cvUrl =
    "https://drive.google.com/file/d/1RHZ70hbNaDx6DMejMmldb9bcMn9blk55/view?usp=sharing";

  const gotoGithub = () => {
    window.open(
      "https://github.com/MinThantMaung",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const gotoLinkedIn = () => {
    window.open(
      "https://www.linkedin.com/in/min-thant-maung-2620411b3/",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    console.log("Form data:", data);
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-svh items-center overflow-hidden bg-[#faf6f1] px-5 py-24 sm:px-10 lg:px-16"
    >
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 size-96 rounded-full bg-orange-200/15 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Left Column */}
          <div>
            {/* Section Label */}
            <div className="mb-10 flex items-center gap-5">
              <span className="text-sm font-bold tracking-wider text-orange-500">
                05
              </span>

              <span className="h-px w-8 bg-orange-500/50" />

              <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground/65 sm:text-sm">
                Contact
              </h2>
            </div>

            {/* Heading */}
            <h3 className="max-w-2xl font-serif text-[clamp(2.8rem,5vw,5rem)] font-medium leading-[1.12] tracking-[-0.045em] text-foreground">
              Let's build
              <br />
              something <span className="text-orange-500">useful.</span>
            </h3>

            {/* Accent */}
            <div className="my-7 h-1 w-14 rounded-full bg-orange-500" />

            {/* Description */}
            <p className="max-w-lg text-base leading-[1.9] text-foreground/70 sm:text-lg">
              Interested in my work? I'd love to hear about your team, upcoming
              opportunities, or ideas worth building together.
            </p>

            {/* Contact Links */}
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-5 sm:mt-12">
              <a
                href=""
                onClick={gotoGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground/75 transition-colors duration-300 hover:text-orange-500"
              >
                <FaGithub className="size-5" />
                Github
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <span className="hidden h-5 w-px bg-foreground/15 sm:block" />

              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                onClick={gotoLinkedIn}
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground/75 transition-colors duration-300 hover:text-orange-500"
              >
                <FaLinkedin className="size-5" />
                LinkedIn
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <span className="hidden h-5 w-px bg-foreground/15 sm:block" />

              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground/75 transition-colors duration-300 hover:text-orange-500"
              >
                <FileText className="size-5" />
                Resume
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column — Contact Form */}
          <div className="rounded-2xl border border-orange-950/5 bg-[#fffaf5]/90 p-5 shadow-xl shadow-orange-950/5 sm:p-8 lg:p-10">
            <div className="mb-8">
              <h4 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
                Send a message
              </h4>
              <p className="mt-2 text-sm text-foreground/60">
                Have something in mind? Send me a note.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-6"
            >
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="contact-name" className="text-sm font-medium">
                  Name
                </Label>

                <Input
                  id="contact-name"
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  {...register("name")}
                  className="h-12 rounded-lg border-foreground/10 bg-white px-4 shadow-none transition-colors duration-300 focus-visible:border-orange-500 focus-visible:ring-orange-500/15"
                />

                {errors.name && (
                  <p className="text-xs text-red-600">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-sm font-medium">
                  Email
                </Label>

                <Input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                  className="h-12 rounded-lg border-foreground/10 bg-white px-4 shadow-none transition-colors duration-300 focus-visible:border-orange-500 focus-visible:ring-orange-500/15"
                />

                {errors.email && (
                  <p className="text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label
                  htmlFor="contact-message"
                  className="text-sm font-medium"
                >
                  Message
                </Label>

                <Textarea
                  id="contact-message"
                  placeholder="Tell me about your team, project, or opportunity..."
                  rows={5}
                  aria-invalid={!!errors.message}
                  {...register("message")}
                  className="min-h-32 resize-y rounded-lg border-foreground/10 bg-white px-4 py-3 shadow-none transition-colors duration-300 focus-visible:border-orange-500 focus-visible:ring-orange-500/15"
                />

                {errors.message && (
                  <p className="text-xs text-red-600">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="group h-12 w-full cursor-pointer rounded-lg bg-orange-500 text-sm font-semibold text-white shadow-md shadow-orange-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send message"}
                <Send className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
