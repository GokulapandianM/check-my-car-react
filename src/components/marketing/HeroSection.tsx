"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Container } from "@/components/shared/Container";

const BOOKING_FIELDS: { name: string; label: string; options: string[] }[] = [
  {
    name: "vehicleType",
    label: "Vehicle Type",
    options: ["Hatchback", "Sedan", "SUV", "Luxury", "Commercial"],
  },
  {
    name: "service",
    label: "Service",
    options: ["Used Car Inspection", "New Car PDI"],
  },
  {
    name: "city",
    label: "City",
    options: ["Chennai"],
  },
];

/**
 * Homepage hero: dark banner with headline and a booking lead-in widget.
 * The widget doesn't submit real booking data yet — it hands off to the
 * /book wizard, which owns the actual booking flow.
 */
export function HeroSection() {
  const router = useRouter();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.success("Let's find your inspection slot!");
    router.push("/book");
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-charcoal text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 22px)",
        }}
      />
      <div
        className="pointer-events-none absolute -right-20 -top-[120px] h-[420px] w-[420px] rounded-full blur-[20px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232,51,58,0.22), transparent 70%)",
        }}
      />

      <Container className="relative py-[72px] pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="mx-auto max-w-[14ch] text-balance font-heading text-[clamp(34px,6vw,60px)] font-bold leading-[1.1]">
            India&apos;s Most <span className="text-primary">Trusted</span>{" "}
            Car Inspection Platform
          </h1>

          <p className="mx-auto mt-[22px] max-w-[52ch] text-[clamp(16px,2.2vw,19px)] leading-relaxed text-gray-300">
            Expert 200-point inspections. Detailed health reports. Know
            exactly what you&apos;re buying.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        >
          <form
            id="book"
            onSubmit={handleSubmit}
            className="mx-auto mt-11 max-w-[920px] rounded-[20px] bg-white p-6 text-left text-foreground shadow-[0_30px_70px_rgba(0,0,0,0.35)]"
          >
            <div className="grid grid-cols-1 items-end gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {BOOKING_FIELDS.map((field) => (
                <label
                  key={field.name}
                  className="flex flex-col gap-[7px] text-[12.5px] font-semibold uppercase tracking-[0.04em] text-muted-foreground"
                >
                  {field.label}
                  <Select defaultValue={field.options[0]} name={field.name}>
                    <SelectTrigger className="h-auto rounded-[10px] border-[1.5px] border-border bg-card px-3.5 py-[13px] text-[15px] font-medium text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </label>
              ))}
            </div>
            <Button
              type="submit"
              size="lg"
              className="mt-4 h-auto w-full rounded-xl py-4 text-base shadow-[0_8px_22px_rgba(232,51,58,0.32)] transition-all hover:-translate-y-px"
            >
              Check Availability →
            </Button>
          </form>
        </motion.div>
      </Container>
    </section>
  );
}
