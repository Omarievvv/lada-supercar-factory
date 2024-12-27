import React, { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CarGallery from "@/components/CarGallery";
import WarrantySection from "@/components/WarrantySection";
import Promotion from "@/components/Promotion";

const Index = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Сообщение отправлено! Мы свяжемся с вами в ближайшее время.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <HeroSection />
      <AboutSection />
      <CarGallery />
      <WarrantySection />
      
      {/* Contact Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Связаться с Нами</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Контактная Информация</h3>
              <div className="space-y-4">
                <p>
                  <strong>Адрес:</strong><br />
                  445024, Россия, Самарская область,<br />
                  г. Тольятти, Южное шоссе, 36
                </p>
                <p>
                  <strong>Телефон:</strong><br />
                  +7 (800) 700-52-32
                </p>
                <p>
                  <strong>Email:</strong><br />
                  info@lada-supercars.ru
                </p>
                <p>
                  <strong>Время работы:</strong><br />
                  Пн-Пт: 9:00 - 18:00<br />
                  Сб-Вс: По предварительной записи
                </p>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2">Имя</label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-zinc-800 border-zinc-700"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2">Email</label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-zinc-800 border-zinc-700"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block mb-2">Сообщение</label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="bg-zinc-800 border-zinc-700"
                  rows={4}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Отправить
              </Button>
            </form>
          </div>
        </div>
      </section>
      <Promotion />
    </div>
  );
};

export default Index;