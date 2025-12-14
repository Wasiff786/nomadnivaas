import React, { useEffect, useState } from 'react';
import { Package, Users, MapPin, Award } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface Stat {
  icon: any;
  value: number;
  suffix: string;
  label: string;
  color: string;
}

const StatsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats: Stat[] = [
    { icon: Package, value: 50, suffix: '+', label: 'Travel Packages', color: 'text-blue-600' },
    { icon: Users, value: 15000, suffix: '+', label: 'Happy Travelers', color: 'text-purple-600' },
    { icon: MapPin, value: 40, suffix: '+', label: 'Destinations', color: 'text-green-600' },
    { icon: Award, value: 5, suffix: '+', label: 'Years Experience', color: 'text-orange-600' },
  ];

  const Counter: React.FC<{ target: number; suffix: string; isInView: boolean }> = ({ target, suffix, isInView }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isInView) return;

      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = target / steps;
      const stepDuration = duration / steps;

      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }, [target, isInView]);

    return <>{count}{suffix}</>;
  };

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`w-16 h-16 ${stat.color.replace('text-', 'bg-').replace('-600', '-100')} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={32} className={stat.color} />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  <Counter target={stat.value} suffix={stat.suffix} isInView={isInView} />
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;


