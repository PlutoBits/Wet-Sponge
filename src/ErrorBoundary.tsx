import { Component, type ReactNode } from "react";
import Face from "./assets/components/Face";

class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? (
      <Face type="sad" text="Something broke" />
    ) : (
      this.props.children
    );
  }
}

export default ErrorBoundary;
