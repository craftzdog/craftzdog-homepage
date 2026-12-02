import { Component, type ReactNode } from "react";

type SceneErrorBoundaryProps = {
  onError: () => void;
  children: ReactNode;
};

type SceneErrorBoundaryState = {
  hasError: boolean;
};

/** Renders nothing, and reports the failure, when the 3D scene cannot be created. */
export class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  override state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(): void {
    this.props.onError();
  }

  override render(): ReactNode {
    return this.state.hasError ? null : this.props.children;
  }
}
