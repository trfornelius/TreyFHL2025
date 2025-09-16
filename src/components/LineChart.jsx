// React functional component for line charts
// Purpose: Native SVG line chart with Fluent UI styling and animations
import React, { useState, useMemo } from 'react';

export function LineChart({ data, xKey, yKey, color = '#0078d4', height = 250, showGrid = true, animated = true }) {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const { points, xScale, yScale, maxY, minY } = useMemo(() => {
    if (!data || data.length === 0) return { points: [], xScale: () => 0, yScale: () => 0 };

    const values = data.map(d => d[yKey]);
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);
    const padding = (maxValue - minValue) * 0.1;
    
    const chartWidth = 100; // percentage
    const chartHeight = 80; // percentage
    
    const xScale = (index) => (index / (data.length - 1)) * chartWidth;
    const yScale = (value) => chartHeight - ((value - minValue + padding) / (maxValue - minValue + 2 * padding)) * chartHeight;
    
    const points = data.map((d, i) => ({
      x: xScale(i),
      y: yScale(d[yKey]),
      value: d[yKey],
      label: d[xKey],
      index: i
    }));

    return { points, xScale, yScale, maxY: maxValue, minY: minValue };
  }, [data, xKey, yKey]);

  const pathData = points.length > 1 ? points.reduce((path, point, index) => {
    const command = index === 0 ? 'M' : 'L';
    return `${path} ${command} ${point.x} ${point.y}`;
  }, '') : '';

  return (
    <div className="w-full" style={{ height: `${height}px` }}>
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 100 100" 
        className="overflow-visible"
      >
        {/* Grid lines */}
        {showGrid && (
          <g className="opacity-20">
            {/* Horizontal grid lines */}
            {[0, 25, 50, 75, 100].map(y => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="100"
                y2={y}
                stroke="#6b7280"
                strokeWidth="0.2"
              />
            ))}
            {/* Vertical grid lines */}
            {points.map((point, index) => (
              <line
                key={index}
                x1={point.x}
                y1="0"
                x2={point.x}
                y2="100"
                stroke="#6b7280"
                strokeWidth="0.2"
              />
            ))}
          </g>
        )}

        {/* Line path */}
        {pathData && (
          <path
            d={pathData}
            fill="none"
            stroke={color}
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={animated ? "transition-all duration-300" : ""}
          />
        )}

        {/* Data points */}
        {points.map((point, index) => (
          <g key={index}>
            {/* Point circle */}
            <circle
              cx={point.x}
              cy={point.y}
              r={hoveredPoint === index ? "1.2" : "0.8"}
              fill={color}
              className={`transition-all duration-200 cursor-pointer ${animated ? "hover:scale-150" : ""}`}
              onMouseEnter={() => setHoveredPoint(index)}
              onMouseLeave={() => setHoveredPoint(null)}
            />
            
            {/* Hover tooltip */}
            {hoveredPoint === index && (
              <g>
                <rect
                  x={point.x - 8}
                  y={point.y - 12}
                  width="16"
                  height="8"
                  rx="2"
                  fill="rgba(0, 0, 0, 0.8)"
                  className="animate-fadeIn"
                />
                <text
                  x={point.x}
                  y={point.y - 6}
                  textAnchor="middle"
                  fontSize="3"
                  fill="white"
                  className="pointer-events-none"
                >
                  {point.value.toLocaleString()}
                </text>
              </g>
            )}
          </g>
        ))}

        {/* Area under curve (optional gradient) */}
        <defs>
          <linearGradient id={`gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.1" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {pathData && (
          <path
            d={`${pathData} L ${points[points.length - 1]?.x} 100 L ${points[0]?.x} 100 Z`}
            fill={`url(#gradient-${color.replace('#', '')})`}
          />
        )}
      </svg>

      {/* X-axis labels */}
      <div className="flex justify-between mt-2 px-2">
        {data?.map((d, index) => (
          <span key={index} className="text-xs text-gray-500 font-medium">
            {d[xKey]}
          </span>
        ))}
      </div>
    </div>
  );
}