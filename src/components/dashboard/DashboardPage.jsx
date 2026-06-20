import DashboardLayout from './DashboardLayout'
import StatCards from './StatCards'
import RevenueChart from './RevenueChart'
import RecentActivity from './RecentActivity'
import NeedsAttention from './NeedsAttention'
import LowStock from './LowStock'

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      <StatCards />
      <RevenueChart />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <RecentActivity />
        <div className="flex flex-col gap-6">
          <NeedsAttention />
          <LowStock />
        </div>
      </div>
    </DashboardLayout>
  )
}
