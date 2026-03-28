import Door from './components/Door'
import { useRoleStore } from './store/roleStore'

function App() {
  const { role, setRole } = useRoleStore()

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">我的墙面</h1>
      <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Door role={role} onSwitch={setRole} />
        <div className="bg-white rounded shadow p-4">
          公告板
          <p className="text-sm text-gray-500">
            {role === 'hr' && '显示：项目经历、技术文章'}
            {role === 'friend' && '显示：摄影、日常分享'}
            {role === 'guest' && '显示：公开博客内容'}
          </p>
        </div>
        <div className="bg-white rounded shadow p-4">邮箱（待开发）</div>
        <div className="bg-white rounded shadow p-4">自助售卖机（待开发）</div>
      </div>
    </div>
  )
}

export default App