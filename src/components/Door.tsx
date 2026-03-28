import React from 'react'

type Role = 'guest' | 'friend' | 'hr'

interface DoorProps {
  role: Role
  onSwitch: (role: Role) => void
}

const Door: React.FC<DoorProps> = ({ role, onSwitch }) => {
  const roles: Role[] = ['guest', 'friend', 'hr']
  const roleNames = { guest: '网友', friend: '朋友', hr: 'HR' }

  return (
    <div className="bg-amber-800 rounded-lg p-4 shadow-lg relative">
      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-500 rounded-full shadow"></div>
      <h2 className="text-white text-xl font-bold mb-3 text-center">🚪 门</h2>
      <div className="bg-amber-700 rounded p-3">
        <p className="text-white text-sm mb-2">当前身份：{roleNames[role]}</p>
        <div className="flex justify-around gap-2">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => onSwitch(r)}
              className={`px-3 py-1 rounded text-sm transition ${
                role === r
                  ? 'bg-yellow-500 text-gray-900'
                  : 'bg-amber-600 text-white hover:bg-amber-500'
              }`}
            >
              {roleNames[r]}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 text-white text-xs text-center">
        {role === 'guest' && '👋 欢迎浏览公开内容'}
        {role === 'friend' && '🤝 朋友，更多生活分享可见'}
        {role === 'hr' && '💼 HR，这是我的专业项目经历'}
      </div>
    </div>
  )
}

export default Door