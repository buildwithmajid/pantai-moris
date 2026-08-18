import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import PhotoBlock from '../components/PhotoBlock'

export default function KabarDetail() {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('kabar').select('*').eq('slug', slug).single().then(({ data }) => {
      setItem(data)
      setLoading(false)
    })
  }, [slug])

  if (loading) return <div className="max-w-3xl mx-auto px-6 py-24 text-ink/50">Memuat…</div>
  if (!item) return (
    <div className="max-w-3xl mx-auto px-6 py-24">
      <p className="text-ink/60">Berita tidak ditemukan.</p>
      <Link to="/kabar" className="text-accent text-sm font-medium">← Kembali ke Kabar</Link>
    </div>
  )

  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <Link to="/kabar" className="text-accent text-sm font-medium">← Kembali ke Kabar</Link>
      <div className="text-xs text-accent font-medium mt-6 mb-2">
        {item.kategori} • {new Date(item.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
      </div>
      <h1 className="font-display text-3xl md:text-4xl font-semibold leading-tight mb-6">{item.judul}</h1>
      {item.gambar_url ? (
  <img src={item.gambar_url} alt={item.judul} className="w-full h-[320px] object-cover rounded-2xl mb-8" />
) : (
  <PhotoBlock className="h-[320px] mb-8" />
)}
      <p className="text-ink/80 leading-relaxed whitespace-pre-line">{item.konten}</p>
    </article>
  )
}
