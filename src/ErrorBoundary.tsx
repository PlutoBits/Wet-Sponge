import { Component, type ReactNode } from "react";
import NotFoundPage from "./assets/pages/NotFoundPage";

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
      <NotFoundPage
        message="Something broke on our side. Try refreshing."
        fullType="SOMETHING BROKE"
        ErrorNum="500"
        reload={true}
      />
    ) : (
      this.props.children
    );
  }
}

export default ErrorBoundary;
