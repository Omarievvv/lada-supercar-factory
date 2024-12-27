import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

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

  const carImages = [
    "/lovable-uploads/c96eebe8-10b4-450c-9738-a7e0d7c1d052.png",
    "/lovable-uploads/2ac81f47-023c-4f5c-80b6-1619c8f4872c.png",
    "/lovable-uploads/18816841-9700-4b97-afb7-b43b33866fc5.png"
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen">
        <img 
          src={carImages[0]} 
          alt="LADA Supercar" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-6xl font-bold mb-4">LADA SUPERCARS</h1>
            <p className="text-xl">Будущее российского автопрома</p>
          </div>
        </div>
      </section>

      {/* About Factory Section */}
      <section className="py-20 px-4 md:px-8 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">О Заводе</h2>
          <p className="text-lg mb-6">
            Наш инновационный завод LADA Supercars специализируется на производстве 
            высокопроизводительных спортивных автомобилей, сочетающих в себе передовые 
            технологии и легендарное наследие бренда LADA.
          </p>
          <p className="text-lg">
            Каждый автомобиль собирается вручную нашими высококвалифицированными 
            специалистами с использованием самых современных материалов и технологий.
          </p>
        </div>
      </section>

      {/* Car Gallery */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Наши Модели</h2>
          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {carImages.map((image, index) => (
                <CarouselItem key={index}>
                  <img 
                    src={image} 
                    alt={`LADA Supercar ${index + 1}`} 
                    className="w-full h-[500px] object-cover rounded-lg"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 md:px-8 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Модели и Цены</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-zinc-800 border-zinc-700">
              <CardHeader>
                <CardTitle>LADA Raven Base</CardTitle>
                <CardDescription className="text-zinc-400">Базовая комплектация</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold mb-4">от 15,000,000 ₽</p>
                <ul className="space-y-2 text-sm">
                  <li>• 700 л.с.</li>
                  <li>• 0-100 км/ч за 3.2 сек</li>
                  <li>• Максимальная скорость: 350 км/ч</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800 border-zinc-700">
              <CardHeader>
                <CardTitle>LADA Raven Sport</CardTitle>
                <CardDescription className="text-zinc-400">Спортивная версия</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold mb-4">от 20,000,000 ₽</p>
                <ul className="space-y-2 text-sm">
                  <li>• 850 л.с.</li>
                  <li>• 0-100 км/ч за 2.8 сек</li>
                  <li>• Максимальная скорость: 380 км/ч</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800 border-zinc-700">
              <CardHeader>
                <CardTitle>LADA Raven Ultimate</CardTitle>
                <CardDescription className="text-zinc-400">Максимальная комплектация</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold mb-4">от 25,000,000 ₽</p>
                <ul className="space-y-2 text-sm">
                  <li>• 1000 л.с.</li>
                  <li>• 0-100 км/ч за 2.5 сек</li>
                  <li>• Максимальная скорость: 400 км/ч</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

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
            <div>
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
        </div>
      </section>
    </div>
  );
};

export default Index;