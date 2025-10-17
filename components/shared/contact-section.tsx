"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send, Twitter } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "@/components/ui/use-toast";
import { siteConfig } from "@/lib/site-config";

const socialLinks = [
  {
    label: "GitHub",
    href: siteConfig.links.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    icon: Linkedin,
  },
  {
    label: "X",
    href: siteConfig.links.x,
    icon: Twitter,
  },
  {
    label: "Email",
    href: siteConfig.links.email,
    icon: Mail,
  },
] as const;

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
};

export const ContactSection = () => {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = useMemo(
    () =>
      (values: FormState): FormErrors => {
        const nextErrors: FormErrors = {};
        if (!values.name.trim()) {
          nextErrors.name = "Your name is required.";
        }
        if (!values.email.trim()) {
          nextErrors.email = "An email helps us get back to you.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
          nextErrors.email = "Enter a valid email.";
        }
        if (!values.message.trim()) {
          nextErrors.message = "Tell me a little about the project.";
        }
        return nextErrors;
      },
    [],
  );

  const handleChange = (field: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormState((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(formState);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      toast({
        title: "Missing details",
        description: "Please fill in the highlighted fields before sending.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const payload = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to submit form.");
      }

      toast({
        title: "Message sent",
        description: "Thanks for reaching out. I’ll respond shortly.",
        variant: "success",
      });
      setFormState(initialState);
      setErrors({});
    } catch (error) {
      toast({
        title: "Something went wrong",
        description:
          error instanceof Error ? error.message : "The contact service is currently unavailable. Try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-6"
        >
          <Badge variant="outline" className="border-accent/40 text-accent">
            Contact
          </Badge>
          <h2 className="text-balance text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Let’s build the next intelligent product
          </h2>
          <p className="max-w-xl text-base text-foreground/70">
            Drop a message with your idea, product, or bottleneck. I typically reply within 24 hours with a discovery
            slot and an actionable plan.
          </p>

          <TooltipProvider>
            <div className="flex flex-wrap gap-3 pt-2">
              {socialLinks.map((item) => (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80 shadow-soft transition hover:border-accent/50 hover:bg-accent/15 hover:text-accent"
                    >
                      <item.icon className="h-5 w-5 transition group-hover:drop-shadow-[0_0_10px_rgba(108,92,231,0.65)]" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>{item.label}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-[28px] border border-border/50 bg-card/80 p-6 shadow-soft backdrop-blur-xl"
          >
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Your name"
                value={formState.name}
                onChange={handleChange("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="text-sm text-destructive">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formState.email}
                onChange={handleChange("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-destructive">
                  {errors.email}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell me about your project or team."
                rows={5}
                value={formState.message}
                onChange={handleChange("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p id="message-error" className="text-sm text-destructive">
                  {errors.message}
                </p>
              )}
            </div>
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Sending..." : "Send message"}
              <Send className="ml-2 h-4 w-4" />
            </Button>
            <p className="text-sm text-foreground/50">
              This form posts via Formspree. If the endpoint isn’t configured yet, you’ll see a graceful error toast.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
