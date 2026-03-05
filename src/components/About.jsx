export default function About() {
  const highlights = [
    { icon: '🎓', title: 'การศึกษา', desc: 'ปริญญาตรี สาขาวิทยาการคอมพิวเตอร์' },
    { icon: '💼', title: 'ประสบการณ์', desc: '3+ ปี ในการพัฒนาเว็บไซต์' },
    { icon: '🚀', title: 'โปรเจกต์', desc: '20+ โปรเจกต์ที่สำเร็จ' },
  ]

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            เกี่ยวกับผม
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-12 rounded-full"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
                alt="Working on code"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl -z-10"></div>
          </div>

          {/* Text */}
          <div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              ผมเป็นนักพัฒนา Frontend ที่มีความหลงใหลในการสร้างเว็บไซต์ที่สวยงามและใช้งานง่าย
              ผมมีประสบการณ์ในการทำงานกับเทคโนโลยีต่างๆ เช่น React, Vue.js, และ Tailwind CSS
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              นอกจากการเขียนโค้ดแล้ว ผมยังชอบอ่านหนังสือ, เล่นเกม และท่องเที่ยว
              ผมเชื่อว่าการเรียนรู้ไม่มีวันสิ้นสุด และพร้อมเสมอที่จะรับความท้าทายใหม่ๆ
            </p>

            <div className="grid grid-cols-3 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="text-center p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:border-blue-400 hover:shadow-md transition-all duration-200"
                >
                  <span className="text-3xl block mb-2">{item.icon}</span>
                  <h4 className="font-semibold text-sm mb-1 text-gray-800">{item.title}</h4>
                  <p className="text-gray-500 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
