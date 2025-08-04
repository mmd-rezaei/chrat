/**
 * Detects if a chart is single-series or multi-series based on data format
 * @param {Array} data - Chart data array
 * @returns {string} - 'single' or 'multi'
 */
export const detectChartType = (data) => {
  if (!data || data.length === 0) {
    throw new Error('Data is empty or invalid');
  }

  // Check the first data point to determine the format
  const firstPoint = data[0];
  
  if (!Array.isArray(firstPoint) || firstPoint.length !== 2) {
    throw new Error('Invalid data format: each point should be [timestamp, value]');
  }

  const value = firstPoint[1];
  
  // If value is an array, it's multi-series
  if (Array.isArray(value)) {
    return 'multi';
  }
  
  // If value is a number or null, it's single-series
  if (typeof value === 'number' || value === null) {
    return 'single';
  }
  
  throw new Error('Invalid value format: should be number, null, or array');
}; 