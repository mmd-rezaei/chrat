import { detectChartType } from '../utils/chartDetector';
import SingleSeriesChart from './SingleSeriesChart';
import MultiSeriesChart from './MultiSeriesChart';

const Chart = ({ chartData, width = 600, height = 300 }) => {
  const { title, data } = chartData;

  try {
    const chartType = detectChartType(data);

    if (chartType === 'single') {
      return (
        <SingleSeriesChart 
          data={data} 
          title={title} 
          width={width} 
          height={height} 
        />
      );
    } else if (chartType === 'multi') {
      return (
        <MultiSeriesChart 
          data={data} 
          title={title} 
          width={width} 
          height={height} 
        />
      );
    }
  } catch (error) {
    return (
      <div className="chart-error">
        <h3>{title}</h3>
        <p>Error: {error.message}</p>
      </div>
    );
  }
};

export default Chart; 