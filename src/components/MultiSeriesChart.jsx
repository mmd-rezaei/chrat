import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const MultiSeriesChart = ({ data, title, width = 600, height = 300 }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    // Clear previous chart
    d3.select(svgRef.current).selectAll("*").remove();

    // Set up dimensions and margins
    const margin = { top: 20, right: 30, bottom: 30, left: 40 };
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    // Create SVG
    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Extract series data
    const series1 = data.map(d => [d[0], d[1][0]]).filter(d => d[1] !== null);
    const series2 = data.map(d => [d[0], d[1][1]]).filter(d => d[1] !== null);
    const series3 = data.map(d => [d[0], d[1][2]]).filter(d => d[1] !== null);

    // Get all timestamps for x-scale
    const allTimestamps = data.map(d => d[0]);
    const xScale = d3.scaleLinear()
      .domain(d3.extent(allTimestamps))
      .range([0, chartWidth]);

    // Get y-scale domain from all series
    const allValues = [
      ...series1.map(d => d[1]),
      ...series2.map(d => d[1]),
      ...series3.map(d => d[1])
    ];
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(allValues)])
      .range([chartHeight, 0]);

    // Create line generator
    const line = d3.line()
      .x(d => xScale(d[0]))
      .y(d => yScale(d[1]));

    // Colors for each series
    const colors = ['blue', 'green', 'red'];

    // Draw each series
    [series1, series2, series3].forEach((series, index) => {
      if (series.length > 0) {
        // Add the line path
        svg.append('path')
          .datum(series)
          .attr('fill', 'none')
          .attr('stroke', colors[index])
          .attr('stroke-width', 2)
          .attr('d', line);

        // Add dots for data points
        svg.selectAll(`.dot-${index}`)
          .data(series)
          .enter()
          .append('circle')
          .attr('class', `dot-${index}`)
          .attr('cx', d => xScale(d[0]))
          .attr('cy', d => yScale(d[1]))
          .attr('r', 4)
          .attr('fill', colors[index]);
      }
    });

    // Add axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

    svg.append('g')
      .attr('transform', `translate(0,${chartHeight})`)
      .call(xAxis);

    svg.append('g')
      .call(yAxis);

  }, [data, width, height]);

  return (
    <div className="chart-container">
      <h3>{title}</h3>
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default MultiSeriesChart; 