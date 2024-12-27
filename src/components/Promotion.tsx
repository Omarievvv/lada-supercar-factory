import React from 'react';
import { Card, CardContent } from "@/components/ui/card";

const Promotion = () => {
  const isPromotionActive = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 10, 2); // November 2
    const end = new Date(now.getFullYear(), 10, 10); // November 10
    return now >= start && now <= end;
  };

  if (!isPromotionActive()) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="bg-red-600 text-white border-none">
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-2">Специальное предложение!</h3>
          <p>При покупке LADA Supercar с 2 по 10 ноября -</p>
          <p className="text-2xl font-bold mt-2">Комплект зимних шин в подарок!</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Promotion;