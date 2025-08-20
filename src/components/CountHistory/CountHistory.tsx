import type { CountHistoryProps } from '../../types';

function CountHistory({ history }: CountHistoryProps) {
  return (
    <div>
      <h2>History:</h2>
      <ul>
        {history.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
    </div>
  );
}

export default CountHistory;
