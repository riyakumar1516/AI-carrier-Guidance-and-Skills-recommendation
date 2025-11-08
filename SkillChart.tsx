import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { SkillRecommendation } from '../types';
import { useTheme } from '../hooks/useTheme';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface SkillChartProps {
  data: SkillRecommendation[];
}

const SkillChart: React.FC<SkillChartProps> = ({ data }) => {
  const { theme } = useTheme();

  const colors = {
    grid: theme === 'dark' ? '#4A4A4A' : '#D1D5DB',
    axis: theme === 'dark' ? '#A0A0A0' : '#6B7280',
    text: theme === 'dark' ? '#E0E0E0' : '#111827',
    bar: theme === 'dark' ? '#00BFFF' : '#3B82F6',
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
            color: colors.text
        }
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: theme === 'dark' ? '#2D2D2D' : '#F3F4F6',
        titleColor: colors.text,
        bodyColor: colors.text,
        borderColor: theme === 'dark' ? '#00BFFF' : '#3B82F6',
        borderWidth: 1,
      }
    },
    scales: {
      x: {
        ticks: {
          color: colors.axis,
        },
        grid: {
          color: 'transparent',
        },
      },
      y: {
        ticks: {
          color: colors.axis,
        },
        grid: {
          color: colors.grid,
        },
        beginAtZero: true,
        max: 100,
      },
    },
  };

  const chartData = {
    labels: data.map(item => item.skill),
    datasets: [
      {
        label: 'Relevance (1-100)',
        data: data.map(item => item.relevance),
        backgroundColor: colors.bar,
        borderRadius: 4,
      },
    ],
  };

  return (
    <div style={{ position: 'relative', height: '300px' }}>
      <Bar options={options} data={chartData} />
    </div>
  );
};

export default SkillChart;