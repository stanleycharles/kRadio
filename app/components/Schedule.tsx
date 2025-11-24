import { weeklySchedule } from '@/lib/data';
import Link from 'next/link';

export default function Schedule() {
  return (
    <div className="space-y-2">
      <h2 className="text-xl md:text-2xl font-normal mb-4">Alternative Radio</h2>
      <div className="space-y-1 text-sm md:text-base">
        {weeklySchedule.map((item) => (
          <div key={item.day}>
            <span className="font-normal">{item.day}</span>
            <span className="text-blue-600">: {item.genre}</span>
          </div>
        ))}
      </div>
      <div className="pt-4">
        <Link
          href="/live"
          className="text-blue-600 underline hover:text-blue-800 transition-colors"
        >
          Listen Live!
        </Link>
      </div>
    </div>
  );
}
