// Animated SVG score ring — 0-100
import { motion } from 'framer-motion';
import { scoreColor, scoreLabel } from '@/lib/utils';

export default function ScoreCircle({
  score = 0,
  size = 120,
  strokeWidth = 8,
  showLabel = true,
  label,
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const colors = scoreColor(clamped);

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${colors.text} font-bold tnum`} style={{ fontSize: size * 0.28 }}>
            {clamped}
          </span>
          <span className="text-micro text-gray-500 uppercase mt-0.5">
            {label || scoreLabel(clamped)}
          </span>
        </div>
      </div>
      {showLabel && label && null}
    </div>
  );
}
