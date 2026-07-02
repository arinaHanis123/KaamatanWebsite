import { Users, Heart, Star } from 'lucide-react'

export default function SumazauFeatures() {
  return (
    <section className="py-20">
      <div className="container mx-auto grid gap-8 lg:grid-cols-3">
        <div className="card bg-base-200 shadow-xl">
          <div className="card-body items-center">
            <Users size={40} />
            <h2 className="card-title">Welcoming Dance</h2>
            <p>Performed to welcome guests.</p>
          </div>
        </div>

        <div className="card bg-base-200 shadow-xl">
          <div className="card-body items-center">
            <Heart size={40} />
            <h2 className="card-title">Unity</h2>
            <p>Symbol of harmony.</p>
          </div>
        </div>

        <div className="card bg-base-200 shadow-xl">
          <div className="card-body items-center">
            <Star size={40} />
            <h2 className="card-title">Celebration</h2>
            <p>Performed during Kaamatan.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
