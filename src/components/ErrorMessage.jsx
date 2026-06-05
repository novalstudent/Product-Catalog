function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container">
      <h2>Terjadi Kesalahan</h2>
      <p>{message}</p>

      <button onClick={onRetry}>Coba Lagi</button>
    </div>
  );
}

export default ErrorMessage;
