"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "제작 기간은 얼마나 걸리나요?",
    answer:
      "영업일 기준 보통 3일 내외입니다. 상담 후 빠르게 초안을 제작하며, 피드백 반영까지 포함한 기간입니다.",
  },
  {
    question: "스레드 외 다른 SNS에도 사용 가능한가요?",
    answer:
      "네, 범용성 있는 디자인으로 제공됩니다. 인스타그램, 링크드인 등 다양한 플랫폼에서 활용하실 수 있습니다.",
  },
  {
    question: "수정 요청은 몇 번까지 가능한가요?",
    answer:
      "기본 2회의 수정 요청이 포함되어 있으며, 추가 수정이 필요한 경우 별도 협의가 가능합니다.",
  },
  {
    question: "어떤 자료를 준비해야 하나요?",
    answer:
      "기본적인 프로필 사진과 간단한 자기소개만 준비해 주시면 됩니다. 나머지는 상담을 통해 함께 만들어 갑니다.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            FAQ
          </p>
          <h2 className="mt-3 text-balance text-2xl font-bold text-foreground md:text-3xl">
            자주 묻는 질문
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
            {'궁금한 점이 있으신가요? 아래에서 답변을 확인해 보세요.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-border"
              >
                <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
