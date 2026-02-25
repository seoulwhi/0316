"use client"

import { motion } from "framer-motion"
import { MessageCircle, PenTool, Rocket } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Consultation",
    subtitle: "브랜딩 방향성 설정",
    description:
      "채팅 기반의 편안한 상담을 통해 당신의 브랜드 정체성과 목표를 함께 파악합니다.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    subtitle: "맞춤형 명함 제작",
    description:
      "맞춤형 스레드 명함 및 프로필을 제작합니다. AI 기술로 빠르고 정교하게 작업합니다.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Launch",
    subtitle: "운영 가이드와 함께 전달",
    description:
      "실전 스레드 운영 가이드와 함께 전달합니다. 지속 가능한 성장을 위한 팁을 제공합니다.",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Process
          </p>
          <h2 className="mt-3 text-balance text-2xl font-bold text-foreground md:text-3xl">
            간단한 3단계 프로세스
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-muted-foreground">
            {'복잡한 과정 없이, 빠르고 효율적으로 당신만의 디지털 명함을 완성합니다.'}
          </p>
        </motion.div>

        <div className="relative mt-14">
          {/* Connecting line */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-border md:left-1/2 md:block" />

          <div className="flex flex-col gap-10">
            {steps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div
                    className={`rounded-2xl border border-border bg-card p-8 ${
                      i % 2 === 0 ? "md:ml-auto md:mr-8" : "md:mr-auto md:ml-8"
                    } max-w-md`}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                        <item.icon className="size-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-primary">
                          {item.title}
                        </p>
                        <p className="text-base font-bold text-foreground">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Step number (center on desktop) */}
                <div className="absolute left-0 top-0 z-10 hidden md:static md:flex">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20">
                    {item.step}
                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
