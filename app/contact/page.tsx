"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Container from "@/components/Container";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Clock,
  MessageCircle,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "メール",
    content: "fieldbasek@gmail.com",
  },
  {
    icon: Phone,
    title: "電話",
    content: "070-9188-3811",
    link: "tel:070-9188-3811",
  },
  {
    icon: MapPin,
    title: "所在地",
    content: "滋賀県大津市松山町 6-31",
    link: "https://maps.app.goo.gl/PVzS5o7RfNm7uu8F7"
  },
];

const faqTopics = [
  "ご利用について",
  "料金について",
  "予約・キャンセルについて",
  "車両について",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    rentalStartDate: "",
    rentalStartTime: "",
    returnDate: "",
    returnTime: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [hasScheduleError, setHasScheduleError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (
      [
        "rentalStartDate",
        "rentalStartTime",
        "returnDate",
        "returnTime",
      ].includes(e.target.name)
    ) {
      setHasScheduleError(false);
      setSubmitError(null);
    }

    setFormData((currentFormData) => ({
      ...currentFormData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setHasScheduleError(false);

    const rentalSchedule = [
      formData.rentalStartDate,
      formData.rentalStartTime,
      formData.returnDate,
      formData.returnTime,
    ];
    const hasRentalSchedule = rentalSchedule.some(Boolean);

    if (hasRentalSchedule && rentalSchedule.some((value) => !value)) {
      setHasScheduleError(true);
      setSubmitError(
        "利用日程を入力する場合は、利用開始日・利用開始時刻・返却日・返却時刻をすべて選択してください。"
      );
      return;
    }

    if (hasRentalSchedule) {
      const rentalStart = new Date(
        `${formData.rentalStartDate}T${formData.rentalStartTime}`
      );
      const rentalReturn = new Date(
        `${formData.returnDate}T${formData.returnTime}`
      );

      if (rentalReturn <= rentalStart) {
        setHasScheduleError(true);
        setSubmitError("返却日時は利用開始日時より後を選択してください。");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xykonapw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          お名前: formData.name,
          メールアドレス: formData.email,
          電話番号: formData.phone,
          利用開始日: formData.rentalStartDate,
          利用開始時刻: formData.rentalStartTime,
          返却日: formData.returnDate,
          返却時刻: formData.returnTime,
          お問い合わせ内容: formData.message,
          _replyto: formData.email,
          _subject: `【FieldBase-K】お問い合わせ：${formData.name}様`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          rentalStartDate: "",
          rentalStartTime: "",
          returnDate: "",
          returnTime: "",
          message: "",
        });
      } else {
        const data = await response.json().catch(() => null);
        const message =
          data?.errors?.map((err: { message: string }) => err.message).join(", ") ??
          "送信に失敗しました。お手数ですが時間をおいて再度お試しください。";
        setSubmitError(message);
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      setSubmitError(
        "送信中にエラーが発生しました。ネットワーク接続をご確認の上、再度お試しください。"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center py-10 sm:py-20 px-4">
        <Container>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="max-w-2xl mx-auto text-center shadow-2xl">
              <CardContent className="p-6 sm:p-8 md:p-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6"
                >
                  <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" />
                </motion.div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">送信完了</h2>
                <p className="text-base sm:text-lg md:text-xl text-text-sub mb-6 sm:mb-8">
                  お問い合わせありがとうございます。
                  <br />
                  内容を確認次第、担当者よりご連絡させていただきます。
                </p>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-gradient-to-r from-primary to-primary-dark"
                >
                  もう一度送信する
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative h-[35vh] sm:h-[40vh] md:h-[50vh] min-h-[280px] sm:min-h-[350px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1920&q=80"
          alt="お問い合わせ"
          fill
          sizes="100vw"
          className="object-cover object-center brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <Container className="relative h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white px-2"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-4">
              お問い合わせ
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200">
              ご質問・ご予約など、お気軽にお問い合わせください
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="shadow-2xl">
                  <CardContent className="p-4 sm:p-6 md:p-8">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
                      お問い合わせフォーム
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name */}
                      <div>
                        <Label htmlFor="name" className="text-base">
                          お名前 <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="mt-2"
                          placeholder="山田 太郎"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <Label htmlFor="email" className="text-base">
                          メールアドレス <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="mt-2"
                          placeholder="example@email.com"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <Label htmlFor="phone" className="text-base">
                          電話番号
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="mt-2"
                          placeholder="090-1234-5678"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <fieldset className="rounded-xl border border-gray-200 p-4">
                          <legend className="px-2 text-base font-semibold">
                            利用開始日時
                          </legend>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                            <div>
                              <Label htmlFor="rentalStartDate">利用開始日</Label>
                              <Input
                                id="rentalStartDate"
                                name="rentalStartDate"
                                type="date"
                                value={formData.rentalStartDate}
                                onChange={handleChange}
                                aria-invalid={hasScheduleError}
                                aria-describedby={
                                  hasScheduleError
                                    ? "rental-schedule-help rental-schedule-error"
                                    : "rental-schedule-help"
                                }
                                className="mt-2"
                              />
                            </div>
                            <div>
                              <Label htmlFor="rentalStartTime">利用開始時刻</Label>
                              <Input
                                id="rentalStartTime"
                                name="rentalStartTime"
                                type="time"
                                value={formData.rentalStartTime}
                                onChange={handleChange}
                                aria-invalid={hasScheduleError}
                                aria-describedby={
                                  hasScheduleError
                                    ? "rental-schedule-help rental-schedule-error"
                                    : "rental-schedule-help"
                                }
                                className="mt-2"
                              />
                            </div>
                          </div>
                        </fieldset>

                        <fieldset className="rounded-xl border border-gray-200 p-4">
                          <legend className="px-2 text-base font-semibold">
                            返却日時
                          </legend>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                            <div>
                              <Label htmlFor="returnDate">返却日</Label>
                              <Input
                                id="returnDate"
                                name="returnDate"
                                type="date"
                                min={formData.rentalStartDate || undefined}
                                value={formData.returnDate}
                                onChange={handleChange}
                                aria-invalid={hasScheduleError}
                                aria-describedby={
                                  hasScheduleError
                                    ? "rental-schedule-help rental-schedule-error"
                                    : "rental-schedule-help"
                                }
                                className="mt-2"
                              />
                            </div>
                            <div>
                              <Label htmlFor="returnTime">返却時刻</Label>
                              <Input
                                id="returnTime"
                                name="returnTime"
                                type="time"
                                min={
                                  formData.returnDate === formData.rentalStartDate
                                    ? formData.rentalStartTime || undefined
                                    : undefined
                                }
                                value={formData.returnTime}
                                onChange={handleChange}
                                aria-invalid={hasScheduleError}
                                aria-describedby={
                                  hasScheduleError
                                    ? "rental-schedule-help rental-schedule-error"
                                    : "rental-schedule-help"
                                }
                                className="mt-2"
                              />
                            </div>
                          </div>
                        </fieldset>
                      </div>
                      <p id="rental-schedule-help" className="text-sm text-text-sub">
                        ※ 利用日程を入力する場合は、4項目すべてを選択してください
                      </p>

                      {/* Message */}
                      <div>
                        <Label htmlFor="message" className="text-base">
                          お問い合わせ内容 <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          className="mt-2 min-h-[150px]"
                          placeholder="ご質問やご要望など、お気軽にお書きください"
                        />
                      </div>

                      {submitError && (
                        <div
                          id={hasScheduleError ? "rental-schedule-error" : undefined}
                          role="alert"
                          aria-live="assertive"
                          className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        >
                          {submitError}
                        </div>
                      )}

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        size="lg"
                        className="w-full bg-gradient-to-r from-primary to-primary-dark hover:shadow-xl transition-all duration-300 text-lg"
                      >
                        {isSubmitting ? (
                          <>送信中...</>
                        ) : (
                          <>
                            送信する <Send className="ml-2 w-5 h-5" />
                          </>
                        )}
                      </Button>

                      <p className="text-sm text-text-sub text-center">
                        ※ 必須項目は必ずご入力ください
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="shadow-xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-6">直接ご連絡</h3>
                    <div className="space-y-4">
                      {contactInfo.map((info, index) => (
                        <motion.a
                          key={index}
                          href={info.link}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-colors"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                            <info.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-text-sub mb-1">
                              {info.title}
                            </div>
                            <div className="text-sm">{info.content}</div>
                          </div>
                        </motion.a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Business Hours */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="shadow-xl bg-gradient-to-br from-primary/5 to-secondary/5">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                      <Clock className="w-5 h-5 text-primary mr-2" />
                      営業時間
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-sub">平日</span>
                        <span className="font-semibold">9:00 - 18:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-sub">土日祝</span>
                        <span className="font-semibold">9:00 - 18:00</span>
                      </div>
                      <div className="pt-3 border-t border-gray-200">
                        <span className="text-text-sub">不定休</span>
                      </div>
                      <p className="pt-3 leading-relaxed text-text-sub">
                        副業として運営しているため、お問い合わせへのご返信に数日いただく場合がございます。あらかじめご了承ください。
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* FAQ Link */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Card className="shadow-xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                      <MessageCircle className="w-5 h-5 text-primary mr-2" />
                      よくあるご質問
                    </h3>
                    <p className="text-sm text-text-sub mb-4">
                      こちらで解決するかもしれません
                    </p>
                    <ul className="space-y-2 mb-4">
                      {faqTopics.map((topic, index) => (
                        <li key={index} className="text-sm">
                          <span className="text-primary mr-2">→</span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-2 border-primary hover:bg-primary hover:text-white"
                    >
                      <a href="/faq">FAQを見る</a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
