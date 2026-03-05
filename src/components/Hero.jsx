export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-blue-600 text-lg mb-2 font-medium">สวัสดีครับ, ผมชื่อ</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              ภูมิ
            </span>
          </h1>
          <h2 className="text-2xl sm:text-3xl text-gray-500 mb-6 font-light">
            Frontend Developer
          </h2>
          <p className="text-gray-600 text-lg max-w-lg mb-8 leading-relaxed">
            ผมเป็นนักพัฒนาเว็บไซต์ที่หลงใหลในการสร้างประสบการณ์ดิจิทัลที่สวยงามและใช้งานง่าย
            ชอบเรียนรู้เทคโนโลยีใหม่ๆ อยู่เสมอ
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold hover:opacity-90 transition-opacity duration-200 shadow-lg shadow-blue-500/25"
            >
              ติดต่อผม
            </a>
            <a
              href="#about"
              className="px-8 py-3 border border-gray-400 text-gray-700 rounded-full font-semibold hover:border-blue-500 hover:text-blue-600 transition-all duration-200"
            >
              ดูผลงาน
            </a>
          </div>
        </div>

        {/* Profile image */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-2xl shadow-blue-500/20">
              <img
                src="/myphoto.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative ring */}
            <div className="absolute -inset-4 rounded-full border-2 border-purple-500/20 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
