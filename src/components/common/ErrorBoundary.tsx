import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import type { ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

const ErrorBoundary = ({ children }: ErrorBoundaryProps) => (
  <ReactErrorBoundary
    fallbackRender={({ error, resetErrorBoundary }) => (
      <div style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
        <h1>something went wrong 😕</h1>
        {import.meta.env.DEV && (
          <pre style={{ color: "crimson", whiteSpace: "pre-wrap" }}>
            {error instanceof Error ? error.message : String(error)}
          </pre>
        )}
        <button onClick={resetErrorBoundary}>Retry</button>
      </div>
    )}
  >
    {children}
  </ReactErrorBoundary>
);

export default ErrorBoundary;
