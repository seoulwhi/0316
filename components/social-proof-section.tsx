"use client"

import { motion } from "framer-motion"
import { Users, Award, ShieldCheck } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "3,000+",
    label: "Followers",
    description: "스레드 팔로워",
  },
  {
    icon: Award,
    label: "Naver Economic Influencer",
    value: "공식",
    description: "네이버 경제 인플루언서",
  },
  {
    icon: ShieldCheck,
    value: "검증된",
    label: "Verified Branding Strategy",
    description: "브랜딩 전략",
  },
]

export function SocialProofSection() {
  return (
    <section className="border-y border-border bg-card py-16">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-4 rounded-xl bg-background p-6"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="size-6 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
