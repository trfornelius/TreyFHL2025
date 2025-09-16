// React functional component for metric display cards
// Purpose: Show KPI metrics with icons, values, and trend indicators
import React from 'react';

export function MetricCard({ title, value, change, trend, icon, color = '#0078d4' }) {
  const getIcon = (iconType) => {
    const iconProps = {
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: color,
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    };

    switch (iconType) {
      case 'users':
        return (
          <svg {...iconProps}>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        );
      case 'activity':
        return (
          <svg {...iconProps}>
            <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
          </svg>
        );
      case 'code':
        return (
          <svg {...iconProps}>
            <polyline points="16,18 22,12 16,6"/>
            <polyline points="8,6 2,12 8,18"/>
          </svg>
        );
      case 'checkmark':
        return (
          <svg {...iconProps}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
        );
      default:
        return (
          <svg {...iconProps}>
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
        );
    }
  };

  const getTrendIcon = () => {
    const trendProps = {
      width: "16",
      height: "16",
      viewBox: "0 0 16 16",
      fill: "none"
    };

    if (trend === 'up') {
      return (
        <svg {...trendProps}>
          <path 
            d="M4 12l4-4 4 4" 
            stroke="#107c10" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      );
    } else if (trend === 'down') {
      return (
        <svg {...trendProps}>
          <path 
            d="M4 6l4 4 4-4" 
            stroke="#d13438" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    return null;
  };

  const getChangeColor = () => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 rounded-lg" style={{ backgroundColor: `${color}15` }}>
          {getIcon(icon)}
        </div>
        {change && (
          <div className={`flex items-center gap-1 text-sm font-medium ${getChangeColor()}`}>
            {getTrendIcon()}
            <span>{change}</span>
          </div>
        )}
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
        <p className="text-sm text-gray-600 font-medium">{title}</p>
      </div>
      
      {/* Progress indicator (optional) */}
      {trend && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-1">
            <div 
              className="h-1 rounded-full transition-all duration-300"
              style={{ 
                backgroundColor: trend === 'up' ? '#107c10' : trend === 'down' ? '#d13438' : '#6b7280',
                width: trend === 'up' ? '75%' : trend === 'down' ? '45%' : '60%'
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}