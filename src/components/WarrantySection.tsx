import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const WarrantySection = () => (
  <section className="py-20 px-4 md:px-8 bg-zinc-900">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-12">Гарантийное Обслуживание</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="bg-zinc-800 border-zinc-700">
          <CardHeader>
            <CardTitle>Базовая Гарантия</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li>• 3 года или 100,000 км пробега</li>
              <li>• Бесплатное ТО в первый год</li>
              <li>• 24/7 техническая поддержка</li>
              <li>• Помощь на дороге</li>
            </ul>
          </CardContent>
        </Card>
        <Card className="bg-zinc-800 border-zinc-700">
          <CardHeader>
            <CardTitle>Расширенная Гарантия</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li>• 5 лет или 150,000 км пробега</li>
              <li>• Бесплатное ТО в течение 2 лет</li>
              <li>• Приоритетное обслуживание</li>
              <li>• Замена деталей без очереди</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);

export default WarrantySection;