
import { Chart, Title, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement } from 'chart.js/auto';

export default defineNuxtPlugin(() => {
  Chart.register( CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend );
});