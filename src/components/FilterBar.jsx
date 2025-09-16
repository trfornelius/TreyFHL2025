// React functional component for report filter bar
// Purpose: Time range and metric filtering controls
import React from 'react';

export function FilterBar({ timeRange, onTimeRangeChange, selectedMetric, onMetricChange }) {
  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  const metricOptions = [
    { value: 'adoption', label: 'Adoption Rate' },
    { value: 'usage', label: 'Usage Metrics' },
    { value: 'performance', label: 'Performance' },
    { value: 'engagement', label: 'User Engagement' }
  ];

  return (
    <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex items-center gap-6">
        {/* Time Range Selector */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Time Range:</label>
          <select
            value={timeRange}
            onChange={(e) => onTimeRangeChange?.(e.target.value)}
            className="block w-40 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            {timeRangeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Metric Selector */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">View:</label>
          <select
            value={selectedMetric}
            onChange={(e) => onMetricChange?.(e.target.value)}
            className="block w-40 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            {metricOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date Range Display */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-400">
            <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M5 1v4M11 1v4M2 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span>
            {timeRange === '7d' && 'Sep 9, 2025 - Sep 16, 2025'}
            {timeRange === '30d' && 'Aug 17, 2025 - Sep 16, 2025'}
            {timeRange === '90d' && 'Jun 18, 2025 - Sep 16, 2025'}
            {timeRange === '1y' && 'Sep 16, 2024 - Sep 16, 2025'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Refresh Button */}
        <button
          className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          aria-label="Refresh data"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mr-2">
            <path d="M1.5 8a6.5 6.5 0 0113 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M12 5.5L14.5 8 12 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Refresh
        </button>

        {/* Auto-refresh Toggle */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-700">Auto-refresh:</label>
          <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">
            <span className="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}