import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('[Pantai Moris ErrorBoundary]', error, info)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback
      }
      return (
        <div className="min-h-screen bg-sand flex items-center justify-center px-6">
          <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-sm border border-ink/10">
            <h1 className="font-display text-2xl font-semibold text-ink mb-2">
              Terjadi Kendala Teknis
            </h1>
            <p className="text-sm text-ink/60 mb-6">
              Maaf, halaman mengalami gangguan sementara. Silakan muat ulang atau kembali ke beranda.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-full"
              >
                Muat Ulang
              </button>
              <a
                href="/"
                className="border border-ink/20 hover:border-accent hover:text-accent transition-colors text-sm font-medium px-5 py-2.5 rounded-full"
              >
                Ke Beranda
              </a>
            </div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
