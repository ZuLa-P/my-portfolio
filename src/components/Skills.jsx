export default function Skills() {
  const skills = [
    { name: 'React', level: 90, color: 'from-cyan-400 to-blue-500' },
    { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-orange-500' },
    { name: 'TypeScript', level: 75, color: 'from-blue-400 to-indigo-500' },
    { name: 'Tailwind CSS', level: 90, color: 'from-teal-400 to-cyan-500' },
    { name: 'Node.js', level: 70, color: 'from-green-400 to-emerald-500' },
    { name: 'Python', level: 65, color: 'from-blue-400 to-yellow-400' },
  ]

  const tools = [
    { name: 'VS Code', icon: '💻' },
    { name: 'Git', icon: '🔀' },
    { name: 'Figma', icon: '🎨' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Postman', icon: '📮' },
    { name: 'Notion', icon: '📝' },
  ]

  return (
    <section id="skills" className="py-24 px-4 bg-blue-50/60">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            ทักษะของผม
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12 rounded-full"></div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Skill bars */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">ภาษา & เฟรมเวิร์ค</h3>
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">{skill.name}</span>
                  <span className="text-gray-500 text-sm">{skill.level}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-6">เครื่องมือที่ใช้</h3>
            <div className="grid grid-cols-3 gap-4">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex flex-col items-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm hover:border-blue-400 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                >
                  <span className="text-4xl mb-3">{tool.icon}</span>
                  <span className="text-gray-700 text-sm font-medium">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
