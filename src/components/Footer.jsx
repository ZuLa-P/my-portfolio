export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Poom. สร้างด้วย ❤️ React & Tailwind CSS
        </p>
        <a
          href="#hero"
          className="text-gray-400 hover:text-gray-900 text-sm transition-colors"
        >
          กลับขึ้นด้านบน ↑
        </a>
      </div>
    </footer>
  )
}
