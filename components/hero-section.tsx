"use client"

import { motion } from "framer-motion"
import { ArrowRight, Smartphone } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="cta"
      className="relative flex min-h-screen items-center overflow-hidden bg-background pt-20"
    >
      {/* Subtle background pattern */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 size-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -left-20 bottom-0 size-72 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            네이버 경제 인플루언서
          </div>

          <h1 className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {'당신의 가치를 한 장의 디지털 명함에 담다,'}
            <span className="mt-1 block text-primary">
              {'스레드명함집'}
            </span>
          </h1>

          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {'3,000명의 팔로워가 검증한 네이버 경제 인플루언서의 퍼스널 브랜딩 노하우.'}
          </p>

          <motion.a
            href="#process"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group mt-2 inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-foreground/50" />
              <span className="relative inline-flex size-2 rounded-full bg-primary-foreground" />
            </span>
            지금 바로 내 명함 만들기
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Phone frame */}
            <div className="relative w-64 rounded-[2.5rem] border-[6px] border-foreground/10 bg-card p-1 shadow-2xl md:w-72">
              <div className="overflow-hidden rounded-[2rem] bg-secondary">
                {/* Status bar */}
                <div className="flex items-center justify-between bg-primary px-6 py-3">
                  <span className="text-xs font-semibold text-primary-foreground/80">9:41</span>
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-4 rounded-sm bg-primary-foreground/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-primary-foreground/80" />
                    <div className="h-2.5 w-3.5 rounded-sm bg-primary-foreground/80" />
                  </div>
                </div>
                {/* Profile area */}
                <div className="flex flex-col items-center gap-3 px-6 py-8">
                  <div className="flex size-16 items-center justify-center rounded-full bg-primary/15">
                    <Smartphone className="size-7 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-foreground">스레드 프로필</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">@thread_brand</p>
                  </div>
                  <div className="mt-2 w-full rounded-xl bg-card p-4 shadow-sm">
                    <p className="text-xs font-semibold text-foreground">경제 인플루언서</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                      {'퍼스널 브랜딩 전문가 | 비즈니스 성장 전략'}
                    </p>
                  </div>
                  <div className="mt-1 flex w-full gap-2">
                    <div className="flex flex-1 flex-col items-center rounded-lg bg-card p-3 shadow-sm">
                      <span className="text-sm font-bold text-primary">3K+</span>
                      <span className="text-[10px] text-muted-foreground">팔로워</span>
                    </div>
                    <div className="flex flex-1 flex-col items-center rounded-lg bg-card p-3 shadow-sm">
                      <span className="text-sm font-bold text-primary">98%</span>
                      <span className="text-[10px] text-muted-foreground">만족도</span>
                    </div>
                    <div className="flex flex-1 flex-col items-center rounded-lg bg-card p-3 shadow-sm">
                      <span className="text-sm font-bold text-primary">50+</span>
                      <span className="text-[10px] text-muted-foreground">프로젝트</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -right-6 top-12 rounded-xl bg-card px-4 py-2.5 shadow-lg border border-border"
            >
              <p className="text-[11px] font-bold text-primary">Verified</p>
              <p className="text-[10px] text-muted-foreground">인증된 전문가</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
