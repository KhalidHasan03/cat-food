import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Button } from '@/components/ui/Button'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled UI error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-page flex flex-col items-center py-24 text-center">
          <h1 className="font-display text-3xl font-semibold text-meadow-700">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-ink-soft">
            An unexpected error occurred. Please refresh the page — your cart is safe.
          </p>
          <Button className="mt-6" onClick={() => window.location.reload()}>
            Refresh page
          </Button>
        </div>
      )
    }
    return this.props.children
  }
}