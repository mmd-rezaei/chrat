# Chart Dashboard

A React application that loads chart data from `data.json` and displays it using D3.js. The app automatically detects chart types (single-series or multi-series) and renders them accordingly.

## Features

- **Automatic Chart Type Detection**: Detects single-series vs multi-series charts based on data format
- **Single-Series Charts**: Renders a single continuous line, skipping null values
- **Multi-Series Charts**: Renders three lines (Blue, Green, Red) in the same chart
- **Dynamic Rendering**: Loops through all charts in data.json automatically
- **Error Handling**: Graceful error handling for invalid data
- **Responsive Design**: Clean, modern UI with proper styling

## Data Format

The application expects chart data in the following format:

```json
[
  {
    "title": "Single Series Chart",
    "data": [[timestamp, value]]
  },
  {
    "title": "Multi Series Chart", 
    "data": [[timestamp, [value1, value2, value3]]]
  }
]
```

### Single-Series Format
- `value` is a single number or null
- Example: `[[0, 10], [10, 15], [20, null], [30, 25]]`

### Multi-Series Format
- `value` is an array of three numbers (some can be null)
- Example: `[[0, [34, 45, 75]], [10, [53, 84, 34]]]`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown in the terminal (usually http://localhost:5173)

## Project Structure

```
src/
├── components/
│   ├── Chart.jsx              # Generic chart component with type detection
│   ├── SingleSeriesChart.jsx  # Single series D3 chart
│   └── MultiSeriesChart.jsx   # Multi series D3 chart
├── utils/
│   └── chartDetector.js       # Chart type detection utility
├── App.jsx                    # Main application component
└── App.css                    # Styling
public/
└── data.json                  # Chart data file
```

## Technologies Used

- **React 19** - UI framework
- **D3.js** - Data visualization library
- **Vite** - Build tool and development server

## Chart Rendering Rules

- **Single-Series**: Blue line with dots, skips null values
- **Multi-Series**: Three lines (Blue, Green, Red) with dots, each line skips its own null values
- **Axes**: Automatic scaling based on data ranges
- **Titles**: Displayed above each chart
