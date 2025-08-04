import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const SingleSeriesChart = ({ data, title, width = 600, height = 300 }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    // Clear previous chart
    d3.select(svgRef.current).selectAll("*").remove();

    // Filter out null values
    const validData = data.filter(d => d[1] !== null);

    if (validData.length === 0) return;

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

    // Set up scales
    const xScale = d3.scaleLinear()
      .domain(d3.extent(validData, d => d[0]))
      .range([0, chartWidth]);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(validData, d => d[1])])
      .range([chartHeight, 0]);

    // Create line generator
    const line = d3.line()
      .x(d => xScale(d[0]))
      .y(d => yScale(d[1]));

    // Add the line path
    svg.append('path')
      .datum(validData)
      .attr('fill', 'none')
      .attr('stroke', 'steelblue')
      .attr('stroke-width', 2)
      .attr('d', line);

    // Add dots for data points
    svg.selectAll('.dot')
      .data(validData)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', d => xScale(d[0]))
      .attr('cy', d => yScale(d[1]))
      .attr('r', 4)
      .attr('fill', 'steelblue');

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

export default SingleSeriesChart; 