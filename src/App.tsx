import { 
  LineChart, Line, AreaChart, Area, PieChart, Pie, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  RadialBarChart, RadialBar, Legend
} from 'recharts'
import type { ReactNode } from 'react'
import { useState } from 'react'

// Hourly temperature data (24 hours)
const hourlyData = [
  { hour: '00:00', temp: 18, feelsLike: 17 },
  { hour: '01:00', temp: 17, feelsLike: 16 },
  { hour: '02:00', temp: 16, feelsLike: 15 },
  { hour: '03:00', temp: 15, feelsLike: 14 },
  { hour: '04:00', temp: 15, feelsLike: 14 },
  { hour: '05:00', temp: 16, feelsLike: 15 },
  { hour: '06:00', temp: 18, feelsLike: 17 },
  { hour: '07:00', temp: 21, feelsLike: 20 },
  { hour: '08:00', temp: 24, feelsLike: 23 },
  { hour: '09:00', temp: 27, feelsLike: 26 },
  { hour: '10:00', temp: 29, feelsLike: 28 },
  { hour: '11:00', temp: 31, feelsLike: 30 },
  { hour: '12:00', temp: 32, feelsLike: 31 },
  { hour: '13:00', temp: 33, feelsLike: 32 },
  { hour: '14:00', temp: 34, feelsLike: 33 },
  { hour: '15:00', temp: 34, feelsLike: 33 },
  { hour: '16:00', temp: 33, feelsLike: 32 },
  { hour: '17:00', temp: 31, feelsLike: 30 },
  { hour: '18:00', temp: 28, feelsLike: 27 },
  { hour: '19:00', temp: 25, feelsLike: 24 },
  { hour: '20:00', temp: 23, feelsLike: 22 },
  { hour: '21:00', temp: 21, feelsLike: 20 },
  { hour: '22:00', temp: 20, feelsLike: 19 },
  { hour: '23:00', temp: 19, feelsLike: 18 },
]

// Pie data for temperature distribution - vibrant colors
const tempDistribution = [
  { name: 'Cold (<15°)', value: 4, color: '#0ea5e9' },
  { name: 'Cool (15-20°)', value: 5, color: '#22d3ee' },
  { name: 'Warm (20-25°)', value: 6, color: '#f59e0b' },
  { name: 'Hot (25-30°)', value: 5, color: '#f97316' },
  { name: 'Very Hot (>30°)', value: 4, color: '#ef4444' },
]

const tempRange = [
  { name: 'Night', temp: 16, color: '#1e3a5f' },
  { name: 'Early AM', temp: 20, color: '#0ea5e9' },
  { name: 'Morning', temp: 26, color: '#22d3ee' },
  { name: 'Noon', temp: 32, color: '#f59e0b' },
  { name: 'Afternoon', temp: 34, color: '#f97316' },
  { name: 'Evening', temp: 28, color: '#8b5cf6' },
  { name: 'Late Night', temp: 18, color: '#1e293b' },
]

// 20 Color palettes - vibrant & eye-catching
const colorPalettes = [
  { name: 'Ocean', colors: ['#0077b6', '#00b4d8', '#90e0ef', '#caf0f8'] },
  { name: 'Sunset', colors: ['#f77f00', '#fcbf49', '#fb5607', '#ffbe0b'] },
  { name: 'Forest', colors: ['#2d6a4f', '#40916c', '#52b788', '#95d5b2'] },
  { name: 'Berry', colors: ['#7b2cbf', '#9d4edd', '#c77dff', '#e0aaff'] },
  { name: 'Coral', colors: ['#ff6b6b', '#ee5a5a', '#ff8e8e', '#ffb3b3'] },
  { name: 'Mint', colors: ['#06d6a0', '#118ab2', '#06efac', '#8affcc'] },
  { name: 'Lavender', colors: ['#8338ec', '#3a86ff', '#ff006e', '#fb5607'] },
  { name: 'Slate', colors: ['#64748b', '#94a3b8', '#cbd5e1', '#e2e8f0'] },
  { name: 'Peach', colors: ['#ffbe0b', '#fb5607', '#ff006e', '#8338ec'] },
  { name: 'Teal', colors: ['#0d9488', '#14b8a6', '#2dd4bf', '#5eead4'] },
  { name: 'Rose', colors: ['#f43f5e', '#fb7185', '#fda4af', '#fecdd3'] },
  { name: 'Amber', colors: ['#f59e0b', '#fbbf24', '#fcd34d', '#fef3c7'] },
  { name: 'Violet', colors: ['#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd'] },
  { name: 'Sky', colors: ['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd'] },
  { name: 'Emerald', colors: ['#059669', '#10b981', '#34d399', '#6ee7b7'] },
  { name: 'Crimson', colors: ['#dc2626', '#ef4444', '#f87171', '#fecaca'] },
  { name: 'Sand', colors: ['#78716c', '#a8a29e', '#d6d3d1', '#f5f5f4'] },
  { name: 'Onyx', colors: ['#374151', '#4b5563', '#6b7280', '#9ca3af'] },
  { name: 'Gold', colors: ['#eab308', '#facc15', '#fde047', '#fef08a'] },
  { name: 'Aqua', colors: ['#0891b2', '#22d3ee', '#67e8f9', '#a5f3fc'] },
]

// Chart card component
const ChartCard = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="chart-card">
    <h3 className="chart-title">{title}</h3>
    <div className="chart-container">{children}</div>
  </div>
)

// 1. Simple Line - Ocean
const Chart1 = () => (
  <ChartCard title="1. Simple Line - Ocean">
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Line type="monotone" dataKey="temp" stroke={colorPalettes[0].colors[0]} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 2. Smooth Area - Sunset
const Chart2 = () => (
  <ChartCard title="2. Smooth Area - Sunset">
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Area type="monotone" dataKey="temp" stroke={colorPalettes[1].colors[0]} fill={colorPalettes[1].colors[1]} fillOpacity={0.6} />
      </AreaChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 3. Gradient Area - Forest
const Chart3 = () => (
  <ChartCard title="3. Gradient Area - Forest">
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={hourlyData}>
        <defs>
          <linearGradient id="forestGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={colorPalettes[2].colors[0]} stopOpacity={0.8}/>
            <stop offset="95%" stopColor={colorPalettes[2].colors[2]} stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Area type="monotone" dataKey="temp" stroke={colorPalettes[2].colors[0]} fill="url(#forestGrad)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 4. Dashed Line - Berry
const Chart4 = () => (
  <ChartCard title="4. Dashed Line - Berry">
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Line type="monotone" dataKey="temp" stroke={colorPalettes[3].colors[0]} strokeWidth={2} strokeDasharray="5 5" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 5. Step Line - Coral
const Chart5 = () => (
  <ChartCard title="5. Step Line - Coral">
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Line type="step" dataKey="temp" stroke={colorPalettes[4].colors[0]} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 6. Multi-line - Mint
const Chart6 = () => (
  <ChartCard title="6. Multi-line - Mint">
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Line type="monotone" dataKey="temp" stroke={colorPalettes[5].colors[0]} strokeWidth={2} name="Temperature" />
        <Line type="monotone" dataKey="feelsLike" stroke={colorPalettes[5].colors[1]} strokeWidth={2} name="Feels Like" />
      </LineChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 7. Line with Points - Lavender
const Chart7 = () => (
  <ChartCard title="7. Line with Points - Lavender">
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Line type="monotone" dataKey="temp" stroke={colorPalettes[6].colors[0]} strokeWidth={2} dot={{r: 3, fill: colorPalettes[6].colors[1]}} />
      </LineChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 8. Curved Spline - Slate
const Chart8 = () => (
  <ChartCard title="8. Curved Spline - Slate">
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Line type="natural" dataKey="temp" stroke={colorPalettes[7].colors[0]} strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 9. Stacked Area - Peach
const Chart9 = () => (
  <ChartCard title="9. Stacked Area - Peach">
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 80]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Area type="monotone" dataKey="temp" stackId="1" stroke={colorPalettes[8].colors[0]} fill={colorPalettes[8].colors[1]} />
        <Area type="monotone" dataKey="feelsLike" stackId="1" stroke={colorPalettes[8].colors[2]} fill={colorPalettes[8].colors[3]} />
      </AreaChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 10. Baseline Area - Teal
const Chart10 = () => (
  <ChartCard title="10. Baseline Area - Teal">
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={hourlyData}>
        <XAxis dataKey="hour" tick={{fontSize: 10, fill: '#888'}} interval={3} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[10, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Area type="monotone" dataKey="feelsLike" stroke={colorPalettes[9].colors[0]} fill={colorPalettes[9].colors[2]} fillOpacity={0.5} />
        <Area type="monotone" dataKey="temp" stroke={colorPalettes[9].colors[1]} fill={colorPalettes[9].colors[3]} fillOpacity={0.5} />
      </AreaChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 11. Simple Pie - Rose
const Chart11 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  return (
  <ChartCard title="11. Simple Pie - Rose">
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie 
          data={tempDistribution} 
          dataKey="value" 
          nameKey="name" 
          cx="50%" 
          cy="50%" 
          outerRadius={60}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {tempDistribution.map((entry, index) => (
            <Cell 
              key={index} 
              fill={entry.color} 
              onMouseEnter={() => setActiveIndex(index)}
              stroke="transparent"
              strokeWidth={activeIndex === index ? 4 : 0}
              style={{
                transform: activeIndex === index ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: 'center',
                transition: 'transform 0.2s ease, stroke-width 0.2s ease',
                cursor: 'pointer',
                outline: 'none'
              }}
            />
          ))}
        </Pie>
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
  )
}

// 12. Donut - Amber
const Chart12 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  return (
  <ChartCard title="12. Donut - Amber">
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie 
          data={tempDistribution} 
          dataKey="value" 
          nameKey="name" 
          cx="50%" 
          cy="50%" 
          innerRadius={30}
          outerRadius={60}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {tempDistribution.map((entry, index) => (
            <Cell 
              key={index} 
              fill={entry.color} 
              onMouseEnter={() => setActiveIndex(index)}
              stroke={activeIndex === index ? entry.color : 'transparent'}
              strokeWidth={activeIndex === index ? 4 : 0}
              style={{
                transform: activeIndex === index ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: 'center',
                transition: 'transform 0.2s ease, stroke-width 0.2s ease',
                cursor: 'pointer',
                outline: 'none'
              }}
            />
          ))}
        </Pie>
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
  )
}

// 13. Donut with Center - Violet
const Chart13 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  return (
  <ChartCard title="13. Donut Center - Violet">
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie 
          data={tempDistribution} 
          dataKey="value" 
          nameKey="name" 
          cx="50%" 
          cy="50%" 
          innerRadius={40}
          outerRadius={65}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {tempDistribution.map((entry, index) => (
            <Cell 
              key={index} 
              fill={entry.color} 
              onMouseEnter={() => setActiveIndex(index)}
              stroke={activeIndex === index ? entry.color : 'transparent'}
              strokeWidth={activeIndex === index ? 4 : 0}
              style={{
                transform: activeIndex === index ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: 'center',
                transition: 'transform 0.2s ease, stroke-width 0.2s ease',
                cursor: 'pointer',
                outline: 'none'
              }}
            />
          ))}
        </Pie>
        <text x="50%" y="50%" textAnchor="middle" fill="#fff" fontSize={20} fontWeight="600">28°</text>
        <text x="50%" y="65%" textAnchor="middle" fill="#888" fontSize={12}>avg</text>
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
  )
}

// 14. Half Pie - Sky
const Chart14 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  return (
  <ChartCard title="14. Half Pie - Sky">
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie 
          data={tempRange} 
          dataKey="temp" 
          nameKey="name" 
          cx="50%" 
          cy="80%" 
          startAngle={180} 
          endAngle={0} 
          outerRadius={70}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {tempRange.map((entry, index) => (
            <Cell 
              key={index} 
              fill={entry.color} 
              onMouseEnter={() => setActiveIndex(index)}
              stroke={activeIndex === index ? entry.color : 'transparent'}
              strokeWidth={activeIndex === index ? 4 : 0}
              style={{
                transform: activeIndex === index ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: 'center',
                transition: 'transform 0.2s ease, stroke-width 0.2s ease',
                cursor: 'pointer',
                outline: 'none'
              }}
            />
          ))}
        </Pie>
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
  )
}

// 15. Half Donut - Emerald
const Chart15 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  return (
  <ChartCard title="15. Half Donut - Emerald">
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie 
          data={tempRange} 
          dataKey="temp" 
          nameKey="name" 
          cx="50%" 
          cy="80%" 
          startAngle={180} 
          endAngle={0} 
          innerRadius={30}
          outerRadius={70}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {tempRange.map((entry, index) => (
            <Cell 
              key={index} 
              fill={entry.color} 
              onMouseEnter={() => setActiveIndex(index)}
              stroke={activeIndex === index ? entry.color : 'transparent'}
              strokeWidth={activeIndex === index ? 4 : 0}
              style={{
                transform: activeIndex === index ? 'scale(1.06)' : 'scale(1)',
                transformOrigin: 'center',
                transition: 'transform 0.2s ease, stroke-width 0.2s ease',
                cursor: 'pointer',
                outline: 'none'
              }}
            />
          ))}
        </Pie>
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
  )
}

// 16. Radial Bar - Crimson
const Chart16 = () => (
  <ChartCard title="16. Radial Bar - Crimson">
    <ResponsiveContainer width="100%" height={180}>
      <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" barSize={10} data={tempRange}>
        <RadialBar background={{fill: '#222'}} dataKey="temp" label={{fill: '#fff', position: 'insideStart', fontSize: 10}} />
        <Legend wrapperStyle={{fontSize: 10}} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
      </RadialBarChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 17. Nested Donut - Sand
const Chart17 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  return (
  <ChartCard title="17. Nested Donut - Sand">
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie 
          data={tempDistribution} 
          dataKey="value" 
          nameKey="name" 
          cx="50%" 
          cy="50%" 
          innerRadius={25} 
          outerRadius={40}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {tempDistribution.map((entry, index) => (
            <Cell 
              key={index} 
              fill={entry.color} 
              onMouseEnter={() => setActiveIndex(index)}
              stroke={activeIndex === index ? entry.color : 'transparent'}
              strokeWidth={activeIndex === index ? 3 : 0}
              style={{
                transform: activeIndex === index ? 'scale(1.03)' : 'scale(1)',
                transformOrigin: 'center',
                transition: 'transform 0.2s ease',
                cursor: 'pointer'
              }}
            />
          ))}
        </Pie>
        <Pie 
          data={tempRange.slice(0, 4)} 
          dataKey="temp" 
          nameKey="name" 
          cx="50%" 
          cy="50%" 
          innerRadius={45} 
          outerRadius={60}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {tempRange.slice(0, 4).map((entry, index) => (
            <Cell 
              key={index} 
              fill={entry.color} 
              onMouseEnter={() => setActiveIndex(index)}
              stroke={activeIndex === index ? entry.color : 'transparent'}
              strokeWidth={activeIndex === index ? 3 : 0}
              style={{
                transform: activeIndex === index ? 'scale(1.03)' : 'scale(1)',
                transformOrigin: 'center',
                transition: 'transform 0.2s ease',
                cursor: 'pointer'
              }}
            />
          ))}
        </Pie>
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
  )
}

// 18. Gauge - Onyx
const Chart18 = () => (
  <ChartCard title="18. Gauge - Onyx">
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie data={[{value: 80}, {value: 20}]} dataKey="value" cx="50%" cy="50%" startAngle={180} endAngle={0} innerRadius={50} outerRadius={70}>
          <Cell fill="#22c55e" />
          <Cell fill="#374151" />
        </Pie>
        <text x="50%" y="45%" textAnchor="middle" fill="#fff" fontSize={28} fontWeight="700">28°</text>
        <text x="50%" y="65%" textAnchor="middle" fill="#22c55e" fontSize={14}>warm</text>
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 19. Radar/Spider - Gold
const Chart19 = () => (
  <ChartCard title="19. Radar - Gold">
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={tempRange} layout="vertical" barSize={15}>
        <XAxis type="number" tick={{fontSize: 10, fill: '#888'}} domain={[0, 40]} />
        <YAxis dataKey="name" type="category" tick={{fontSize: 10, fill: '#888'}} width={60} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Bar dataKey="temp" fill={colorPalettes[18].colors[0]} radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
)

// 20. Polar Area - Aqua
const Chart20 = () => (
  <ChartCard title="20. Polar Area - Aqua">
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={hourlyData.slice(0, 12)} barSize={12}>
        <XAxis dataKey="hour" tick={{fontSize: 8, fill: '#888'}} />
        <YAxis tick={{fontSize: 10, fill: '#888'}} domain={[0, 40]} />
        <Tooltip contentStyle={{background: '#1a1a1a', border: '1px solid #333'}} />
        <Bar dataKey="temp" fill={colorPalettes[19].colors[0]} />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
)

function App() {
  return (
    <div className="app">
      <header>
        <h1>Temperature Charts</h1>
        <p>Hourly Temperature Data (24h)</p>
      </header>
      <div className="grid">
        <Chart1 />
        <Chart2 />
        <Chart3 />
        <Chart4 />
        <Chart5 />
        <Chart6 />
        <Chart7 />
        <Chart8 />
        <Chart9 />
        <Chart10 />
        <Chart11 />
        <Chart12 />
        <Chart13 />
        <Chart14 />
        <Chart15 />
        <Chart16 />
        <Chart17 />
        <Chart18 />
        <Chart19 />
        <Chart20 />
      </div>
    </div>
  )
}

export default App