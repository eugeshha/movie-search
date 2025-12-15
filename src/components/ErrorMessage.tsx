import './ErrorMessage.css';

interface ErrorMessageProps {
  message: string;
}

/** Компонент отображения ошибки. */
const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="error-message">
      <div className="error-icon">⚠️</div>
      <p>{message}</p>
    </div>
  );
};

export default ErrorMessage;
