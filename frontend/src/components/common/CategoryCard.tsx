import React from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon, ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  title: string;
  slug: string;
  icon: LucideIcon;
  description?: string;
  partCount?: string;
  featured?: boolean;
}

export function CategoryCard({
  title,
  slug,
  icon: Icon,
  description,
  partCount,
  featured = false,
}: CategoryCardProps) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(slug)}`}
      className={`group relative card-automotive hover:border-amber-500/60 transition-all duration-200 flex flex-col justify-between overflow-hidden ${
        featured ? 'ring-1 ring-amber-500/30' : ''
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700/60 text-amber-500 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors shadow-sm">
            <Icon className="w-6 h-6" />
          </div>
          {partCount && (
            <span className="text-[11px] font-semibold text-slate-400 bg-slate-950 px-2 py-0.5 rounded-full border border-slate-800">
              {partCount}
            </span>
          )}
        </div>

        <div>
          <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
            {title}
          </h3>
          {description && (
            <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-amber-500 group-hover:text-amber-400">
        <span>Explore Parts</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}

export default CategoryCard;
