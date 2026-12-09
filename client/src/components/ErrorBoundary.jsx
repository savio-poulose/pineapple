import { Component } from 'react'

/**
 * Top-level fallback UI so unexpected render/URL errors never white-screen the app.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleGoHome = () => {
    this.setState({ hasError: false })
    window.location.assign('/')
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#f6f1e7] p-6">
          <div className="max-w-md rounded-3xl border-[3px] border-[#161513] bg-[#fffbeb] p-6 text-center shadow-[6px_6px_0px_#161513]">
            <p className="text-3xl" aria-hidden="true">
              🍍
            </p>
            <h1 className="mt-2 font-[var(--font-display)] text-2xl font-extrabold text-[#161513]">
              Something slipped in the kitchen
            </h1>
            <p className="mt-2 text-sm font-medium text-[#44403c]">
              An unexpected error occurred while rendering this page.
            </p>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="mt-5 cursor-pointer rounded-full border-2 border-[#161513] bg-[#ffb703] px-5 py-2 font-[var(--font-mono)] text-xs font-extrabold uppercase tracking-wide text-[#161513] shadow-[3px_3px_0px_#161513] transition-transform hover:-translate-y-0.5"
            >
              Back to Home
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
