import React, { useState, useEffect } from 'react';
import styles from './AnalyticsDashboard.module.css';

interface AnalyticsData {
  totalVolume: number;
  totalSales: number;
  averagePrice: number;
  floorPrice: number;
  uniqueOwners: number;
  marketCap: number;
}

interface AnalyticsDashboardProps {
  className?: string;
}

/**
 * Advanced analytics dashboard component
 * Features: real-time data, charts, and market insights
 */
export default function AnalyticsDashboard({ className = '' }: AnalyticsDashboardProps) {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalVolume: 0,
    totalSales: 0,
    averagePrice: 0,
    floorPrice: 0,
    uniqueOwners: 0,
    marketCap: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | 'all'>('24h');

  // Simulate data fetching
  useEffect(() => {
    const fetchAnalytics = async () => {
      setIsLoading(true);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data - in real app, this would come from your API
      const mockData: AnalyticsData = {
        totalVolume: Math.random() * 1000 + 500,
        totalSales: Math.floor(Math.random() * 100) + 50,
        averagePrice: Math.random() * 10 + 2,
        floorPrice: Math.random() * 5 + 1,
        uniqueOwners: Math.floor(Math.random() * 500) + 200,
        marketCap: Math.random() * 10000 + 5000,
      };
      
      setAnalytics(mockData);
      setIsLoading(false);
    };

    fetchAnalytics();
  }, [timeRange]);

  const formatNumber = (num: number, decimals: number = 2): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(decimals) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(decimals) + 'K';
    }
    return num.toFixed(decimals);
  };

  const formatPrice = (price: number): string => {
    return `${price.toFixed(3)} BNB`;
  };

  const StatCard: React.FC<{
    title: string;
    value: string;
    subtitle?: string;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
  }> = ({ title, value, subtitle, trend, trendValue }) => (
    <div className={styles.statCard}>
      <div className={styles.statHeader}>
        <h4 className={styles.statTitle}>{title}</h4>
        {trend && trendValue && (
          <span className={`${styles.trend} ${styles[trend]}`}>
            {trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→'} {trendValue}
          </span>
        )}
      </div>
      <div className={styles.statValue}>{value}</div>
      {subtitle && <div className={styles.statSubtitle}>{subtitle}</div>}
    </div>
  );

  if (isLoading) {
    return (
      <div className={`${styles.dashboard} ${className}`}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.dashboard} ${className}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>Market Analytics</h2>
        <div className={styles.timeRangeSelector}>
          {(['24h', '7d', '30d', 'all'] as const).map((range) => (
            <button
              key={range}
              className={`${styles.timeButton} ${timeRange === range ? styles.active : ''}`}
              onClick={() => setTimeRange(range)}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.statsGrid}>
        <StatCard
          title="Total Volume"
          value={formatPrice(analytics.totalVolume)}
          subtitle={`${formatNumber(analytics.totalSales)} sales`}
          trend="up"
          trendValue="+12.5%"
        />
        
        <StatCard
          title="Average Price"
          value={formatPrice(analytics.averagePrice)}
          subtitle="Last 24h"
          trend="up"
          trendValue="+5.2%"
        />
        
        <StatCard
          title="Floor Price"
          value={formatPrice(analytics.floorPrice)}
          subtitle="Lowest listed"
          trend="down"
          trendValue="-2.1%"
        />
        
        <StatCard
          title="Unique Owners"
          value={formatNumber(analytics.uniqueOwners, 0)}
          subtitle="Total holders"
          trend="up"
          trendValue="+8.3%"
        />
        
        <StatCard
          title="Market Cap"
          value={formatPrice(analytics.marketCap)}
          subtitle="Estimated"
          trend="up"
          trendValue="+15.7%"
        />
        
        <StatCard
          title="Total Sales"
          value={formatNumber(analytics.totalSales, 0)}
          subtitle="All time"
          trend="up"
          trendValue="+23.1%"
        />
      </div>

      <div className={styles.insights}>
        <h3>Market Insights</h3>
        <div className={styles.insightList}>
          <div className={styles.insight}>
            <span className={styles.insightIcon}>📈</span>
            <span>Volume increased by 12.5% in the last 24 hours</span>
          </div>
          <div className={styles.insight}>
            <span className={styles.insightIcon}>🔥</span>
            <span>Floor price is trending upward with strong demand</span>
          </div>
          <div className={styles.insight}>
            <span className={styles.insightIcon}>👥</span>
            <span>Community growth: +8.3% new unique owners</span>
          </div>
        </div>
      </div>
    </div>
  );
}

