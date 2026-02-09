import { Line } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';

export default function SimulationChart({ data }) {
  const chartData = {
    labels: ['1h', '2h', '3h', '4h', '5h', '6h'],
    datasets: [
      {
        label: 'LP Value Growth',
        data: [100, 102, 105, 108, 110, 112],
        borderColor: '#084b4b',
        backgroundColor: 'rgba(48, 39, 129, 0.2)',
      },
      {
        label: 'Fees Earned',
        data: [0, 2, 4, 7, 10, 14],
        borderColor: '#ff6384',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
      }
    ]
  };

  return (
    <div style={{ padding: 20, border: '1px solid #3e248c', borderRadius: 10, marginTop: 20, backgroundColor: '#fff' }}>
      <h3 style={{ color: '#333', marginTop: 0 }}>📈 Live LP Growth Simulation</h3>
      <Line data={chartData} />
      <p style={{ fontSize: 12, color: '#198fa9', marginTop: 10 }}>
        LP value grows with trading fees (0.25% per swap)
      </p>
    </div>
  );
}