// React functional component for detailed report view
// Purpose: Display comprehensive report analytics with Fluent UI design patterns
import React, { useState } from 'react';
import { LineChart } from './components/LineChart';
import { MetricCard } from './components/MetricCard';
import { DataTable } from './components/DataTable';
import { FilterBar } from './components/FilterBar';

export default function ReportView({ report, onBack }) {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('adoption');

  // Sample data for the report
  const metrics = [
    {
      title: 'Total Users',
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      icon: 'users',
      color: '#0078d4'
    },
    {
      title: 'Active Users',
      value: '1,923',
      change: '+8.3%',
      trend: 'up',
      icon: 'activity',
      color: '#107c10'
    },
    {
      title: 'Code Suggestions',
      value: '45.2K',
      change: '+23.1%',
      trend: 'up',
      icon: 'code',
      color: '#5c2d91'
    },
    {
      title: 'Acceptance Rate',
      value: '67.8%',
      change: '-2.1%',
      trend: 'down',
      icon: 'checkmark',
      color: '#d13438'
    }
  ];

  const chartData = [
    { period: 'Week 1', users: 1200, suggestions: 8500, acceptance: 65 },
    { period: 'Week 2', users: 1450, suggestions: 9200, acceptance: 68 },
    { period: 'Week 3', users: 1680, suggestions: 10100, acceptance: 70 },
    { period: 'Week 4', users: 1923, suggestions: 11800, acceptance: 67 }
  ];

  const tableData = [
    { team: 'Frontend Team', users: 24, adoption: '89%', suggestions: '2.1K', status: 'High' },
    { team: 'Backend Team', users: 18, adoption: '76%', suggestions: '1.8K', status: 'Medium' },
    { team: 'DevOps Team', users: 12, adoption: '92%', suggestions: '1.2K', status: 'High' },
    { team: 'QA Team', users: 15, adoption: '54%', suggestions: '0.9K', status: 'Low' },
    { team: 'Data Team', users: 21, adoption: '81%', suggestions: '1.7K', status: 'High' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50" style={{ fontFamily: 'Segoe UI, Arial, sans-serif' }}>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8.5 3.5L4 8l4.5 4.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm font-medium">Back to Reports</span>
          </button>
        </div>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">{report?.title || 'Report Details'}</h1>
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="3" fill="currentColor"/>
                </svg>
                {report?.author || 'Unknown Author'}
              </span>
              <span>Updated {report?.updated || 'recently'}</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                Active
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium">
              Export
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-6">
        {/* Filter Bar */}
        <FilterBar 
          timeRange={timeRange}
          onTimeRangeChange={setTimeRange}
          selectedMetric={selectedMetric}
          onMetricChange={setSelectedMetric}
        />

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Adoption Trend</h3>
            <LineChart 
              data={chartData} 
              xKey="period" 
              yKey="users"
              color="#0078d4"
              height={300}
            />
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage Analytics</h3>
            <LineChart 
              data={chartData} 
              xKey="period" 
              yKey="suggestions"
              color="#107c10"
              height={300}
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Team Performance</h3>
            <p className="text-sm text-gray-600 mt-1">Detailed breakdown by development team</p>
          </div>
          <DataTable data={tableData} />
        </div>
      </div>
    </div>
  );
}