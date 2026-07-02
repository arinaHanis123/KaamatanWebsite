import Navbar from './Navbar'
import Footer from './Footer'

export default function PageLayout({ children, className = '' }) {
  return (
    <div className={`flex min-h-screen w-full flex-col overflow-x-hidden bg-[#F7F5EF] ${className}`}>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
