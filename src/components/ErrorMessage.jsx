export default function ErrorMessage({ children }) {
  return <div className="error-message" role="alert"><strong>Something needs attention.</strong><span>{children}</span></div>;
}
