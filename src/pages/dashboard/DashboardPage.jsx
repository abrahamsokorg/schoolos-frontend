import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { Users, DollarSign, ClipboardCheck, GraduationCap } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

const stats = [
  { label: 'Total Students', value: '—', icon: Users, color: 'bg-blue-50 text-blue-600' },
  { label: 'Fees Collected', value: formatCurrency(0), icon: DollarSign, color: 'bg-green-50 text-green-600' },
  { label: 'Attendance Today', value: '—', icon: ClipboardCheck, color: 'bg-orange-50 text-orange-600' },
  { label: 'Active Exams', value: '—', icon: GraduationCap, color: 'bg-purple-50 text-purple-600' },
]

const quickActions = [
  { label: 'Enroll Student', to: '/students' },
  { label: 'Mark Attendance', to: '/attendance' },
  { label: 'Record Payment', to: '/finance' },
  { label: 'View Results', to: '/results' },
]

export default function DashboardPage() {
  const { user, currentSchool } = useAuthStore()
  const navigate = useNavigate()

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Good morning, {user?.first_name} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {currentSchool?.name || 'No school selected'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className={`inline-flex p-2.5 rounded-xl ${color} mb-3`}>
              <Icon size={20} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map(({ label, to }) => (
            <button
              key={label}
              onClick={() => navigate(to)}
              className="text-center py-3 px-4 bg-gray-50 hover:bg-blue-50 hover:text-blue-700 rounded-xl text-sm font-medium text-gray-700 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}