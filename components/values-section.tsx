"use client"

import { motion } from "framer-motion"
import { Palette, TrendingUp, Zap } from "lucide-react"

const values = [
  {
    icon: Palette,
    title: "비주얼 아이덴티티",
    subtitle: "Identity",
    description:
      "스레드 환경에 최적화된 비주얼 아이덴티티 구축. 당신만의 독창적인 브랜드 이미지를 만들어 드립니다.",
  },
  {
    icon: TrendingUp,
    title: "성장 전략",
    subtitle: "Growth",
    description:
      "단순 디자인을 넘어 팔로워 성장을 고려한 전략 제공. 데이터 기반의 콘텐츠 가이드를 함께 전달합니다.",
  },
  {
    icon: Zap,
    title: "AI 기반 효율성",
    subtitle: "Efficiency",
    description:
      "바쁜 40대를 위해 AI 기술을 접목한 빠른 작업 속도. 최소한의 시간으로 최고의 결과물을 제공합니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why Us
          </p>
          <h2 className="mt-3 text-balance text-2xl font-bold text-foreground md:text-3xl">
            왜 스레드명함집인가요?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-muted-foreground">
            {'단순한 명함이 아닌, 전문가가 설계한 퍼스널 브랜딩 솔루션을 경험하세요.'}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((item, i) => (
            <motion.div
              key={item.subtitle}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15">
                <item.icon className="size-6 text-primary" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary/60">
                {item.subtitle}
              </p>
              <h3 className="mt-1 text-lg font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
