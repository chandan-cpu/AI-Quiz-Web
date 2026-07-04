import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { LineChart as LineIcon, BarChart3, PieChart as PieIcon, Radar as RadarIcon } from "lucide-react";
import { useTheme } from "../../../context/useTheme";
import { getChartColors } from "./chartTheme";
import ChartCard from "./ChartCard";
import ChartTooltip from "./ChartTooltip";
import {
  dailyScores,
  categoryPerformance,
  answerBreakdown,
  skillRadar,
} from "../../../data/mockData";

const axisTick = (fill) => ({ fill, fontSize: 12 });

export const DailyScoreLineChart = () => {
  const { theme } = useTheme();
  const c = getChartColors(theme);
  return (
    <ChartCard title="Daily Quiz Scores" subtitle="Last 7 days" icon={LineIcon}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={dailyScores} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid stroke={c.grid} vertical={false} />
          <XAxis dataKey="day" tick={axisTick(c.muted)} axisLine={{ stroke: c.axis }} tickLine={false} />
          <YAxis tick={axisTick(c.muted)} axisLine={false} tickLine={false} domain={[50, 100]} />
          <Tooltip content={<ChartTooltip unit="%" />} cursor={{ stroke: c.axis, strokeDasharray: "4 4" }} />
          <Line
            type="monotone"
            dataKey="score"
            name="Score"
            stroke={c.blue}
            strokeWidth={2}
            dot={{ r: 4, fill: c.blue, strokeWidth: 0 }}
            activeDot={{ r: 6 }}
            isAnimationActive
            animationDuration={900}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export const CategoryBarChart = () => {
  const { theme } = useTheme();
  const c = getChartColors(theme);
  return (
    <ChartCard title="Performance by Category" subtitle="Average score per topic" icon={BarChart3}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={categoryPerformance} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid stroke={c.grid} vertical={false} />
          <XAxis dataKey="category" tick={axisTick(c.muted)} axisLine={{ stroke: c.axis }} tickLine={false} interval={0} angle={-20} textAnchor="end" height={50} />
          <YAxis tick={axisTick(c.muted)} axisLine={false} tickLine={false} domain={[0, 100]} />
          <Tooltip content={<ChartTooltip unit="%" />} cursor={{ fill: theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(11,11,11,0.03)" }} />
          <Bar dataKey="score" name="Score" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={900}>
            {categoryPerformance.map((entry) => (
              <Cell key={entry.category} fill={c.blue} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export const AnswerPieChart = () => {
  const { theme } = useTheme();
  const c = getChartColors(theme);
  const colors = [c.green, c.red];
  const total = answerBreakdown.reduce((sum, d) => sum + d.value, 0);
  return (
    <ChartCard title="Correct vs Wrong Answers" subtitle={`${total} total answers`} icon={PieIcon}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={answerBreakdown}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            cornerRadius={4}
            isAnimationActive
            animationDuration={900}
          >
            {answerBreakdown.map((entry, i) => (
              <Cell key={entry.name} fill={colors[i]} stroke={c.surface} strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
          <Legend
            verticalAlign="bottom"
            height={28}
            formatter={(value) => <span style={{ color: c.textSecondary, fontSize: 12 }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export const SkillRadarChartCard = () => {
  const { theme } = useTheme();
  const c = getChartColors(theme);
  return (
    <ChartCard title="Skill Analysis" subtitle="AI-evaluated skill breakdown" icon={RadarIcon}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={skillRadar} outerRadius="75%">
          <PolarGrid stroke={c.grid} />
          <PolarAngleAxis dataKey="skill" tick={axisTick(c.muted)} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Skill"
            dataKey="value"
            stroke={c.violet}
            fill={c.violet}
            fillOpacity={0.35}
            strokeWidth={2}
            isAnimationActive
            animationDuration={900}
          />
          <Tooltip content={<ChartTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

const PerformanceChart = () => (
  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
    <DailyScoreLineChart />
    <CategoryBarChart />
    <AnswerPieChart />
    <SkillRadarChartCard />
  </div>
);

export default PerformanceChart;
