import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  renderToFile,
  Svg,
  Rect,
  Line,
  Circle,
  Path,
  G,
  Defs,
  LinearGradient,
  Stop,
} from "@react-pdf/renderer";

// ── Color Palette ──────────────────────────────────────────────
const colors = {
  primary: "#1a1a2e",
  accent: "#3498db",
  success: "#27ae60",
  danger: "#e74c3c",
  warning: "#f39c12",
  purple: "#9b59b6",
  muted: "#888",
  light: "#f8f9fa",
  border: "#eee",
  white: "#ffffff",
};

// ── Styles ─────────────────────────────────────────────────────
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: colors.white,
    padding: 40,
    paddingBottom: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 10,
    color: colors.muted,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 10,
    marginTop: 15,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  kpiRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 15,
  },
  footer: {
    position: "absolute",
    bottom: 25,
    left: 40,
    right: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 8,
    color: colors.muted,
  },
});

// ── KPI Card Component ─────────────────────────────────────────
const KPICard = ({
  title,
  value,
  change,
  color = colors.accent,
}: {
  title: string;
  value: string;
  change: number;
  color?: string;
}) => (
  <View
    style={{
      width: "23%",
      padding: 12,
      borderRadius: 6,
      backgroundColor: colors.light,
      borderLeftWidth: 3,
      borderLeftColor: color,
    }}
  >
    <Text
      style={{
        fontSize: 8,
        color: colors.muted,
        textTransform: "uppercase",
        letterSpacing: 1,
      }}
    >
      {title}
    </Text>
    <Text
      style={{
        fontSize: 20,
        fontWeight: "bold",
        color: colors.primary,
        marginTop: 4,
      }}
    >
      {value}
    </Text>
    <Text
      style={{
        fontSize: 8,
        color: change >= 0 ? colors.success : colors.danger,
        marginTop: 4,
      }}
    >
      {change >= 0 ? "+" : ""}
      {change}% vs last month
    </Text>
  </View>
);

// ── Bar Chart Component ────────────────────────────────────────
const BarChart = ({
  data,
  width = 480,
  height = 160,
}: {
  data: { label: string; value: number; color: string }[];
  width?: number;
  height?: number;
}) => {
  const maxVal = Math.max(...data.map((d) => d.value));
  const barWidth = (width - 60) / data.length - 10;
  const chartHeight = height - 30;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {/* Grid lines */}
      {[0.25, 0.5, 0.75, 1].map((pct, i) => (
        <Line
          key={i}
          x1="50"
          y1={String(chartHeight - pct * (chartHeight - 10))}
          x2={String(width)}
          y2={String(chartHeight - pct * (chartHeight - 10))}
          stroke="#f0f0f0"
          strokeWidth="0.5"
        />
      ))}

      {/* Bars */}
      {data.map((d, i) => {
        const barHeight = (d.value / maxVal) * (chartHeight - 10);
        const x = 60 + i * (barWidth + 10);
        const y = chartHeight - barHeight;
        return (
          <G key={i}>
            <Defs>
              <LinearGradient id={`bar-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor={d.color} />
                <Stop offset="100%" stopColor={d.color} stopOpacity="0.6" />
              </LinearGradient>
            </Defs>
            <Rect
              x={String(x)}
              y={String(y)}
              width={String(barWidth)}
              height={String(barHeight)}
              fill={`url(#bar-${i})`}
              rx="3"
            />
          </G>
        );
      })}
    </Svg>
  );
};

// ── Data Table Component ───────────────────────────────────────
const DataTable = ({
  headers,
  rows,
}: {
  headers: { label: string; key: string; flex?: number }[];
  rows: Record<string, string>[];
}) => (
  <View style={{ marginVertical: 10 }}>
    {/* Header */}
    <View
      style={{
        flexDirection: "row",
        backgroundColor: colors.primary,
        borderRadius: 4,
        padding: "8 12",
      }}
    >
      {headers.map((h, i) => (
        <Text
          key={i}
          style={{
            flex: h.flex || 1,
            fontSize: 8,
            fontWeight: "bold",
            color: colors.white,
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
          {h.label}
        </Text>
      ))}
    </View>
    {/* Rows */}
    {rows.map((row, i) => (
      <View
        key={i}
        style={{
          flexDirection: "row",
          padding: "6 12",
          backgroundColor: i % 2 === 0 ? colors.white : colors.light,
          borderBottomWidth: 0.5,
          borderBottomColor: colors.border,
        }}
      >
        {headers.map((h, j) => (
          <Text
            key={j}
            style={{
              flex: h.flex || 1,
              fontSize: 9,
              color: "#333",
            }}
          >
            {row[h.key]}
          </Text>
        ))}
      </View>
    ))}
  </View>
);

// ── Sample Data ────────────────────────────────────────────────
const chartData = [
  { label: "Jan", value: 45, color: colors.accent },
  { label: "Feb", value: 62, color: colors.accent },
  { label: "Mar", value: 58, color: colors.accent },
  { label: "Apr", value: 71, color: colors.accent },
  { label: "May", value: 89, color: colors.success },
  { label: "Jun", value: 95, color: colors.success },
];

const tableHeaders = [
  { label: "Product", key: "product", flex: 2 },
  { label: "Revenue", key: "revenue" },
  { label: "Units Sold", key: "units" },
  { label: "Growth", key: "growth" },
];

const tableRows = [
  { product: "Product Alpha", revenue: "$124,500", units: "1,245", growth: "+12.3%" },
  { product: "Product Beta", revenue: "$98,200", units: "982", growth: "+8.7%" },
  { product: "Product Gamma", revenue: "$76,800", units: "768", growth: "+15.1%" },
  { product: "Product Delta", revenue: "$54,300", units: "543", growth: "-2.4%" },
  { product: "Product Epsilon", revenue: "$41,900", units: "419", growth: "+6.8%" },
];

// ── Main Document ──────────────────────────────────────────────
const ReportDocument = () => (
  <Document title="Monthly Sales Report" author="Analytics Team" subject="Sales Report">
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <Text style={styles.title}>Monthly Sales Report</Text>
      <Text style={styles.subtitle}>Generated on March 25, 2026 | Period: February 2026</Text>

      {/* KPI Cards */}
      <View style={styles.kpiRow}>
        <KPICard title="Revenue" value="$395.7K" change={12.5} color={colors.accent} />
        <KPICard title="Orders" value="3,957" change={8.3} color={colors.success} />
        <KPICard title="Customers" value="1,284" change={-2.1} color={colors.warning} />
        <KPICard title="Avg Order" value="$100" change={3.9} color={colors.purple} />
      </View>

      {/* Revenue Chart */}
      <Text style={styles.sectionTitle}>Revenue Trend (H1 2026)</Text>
      <BarChart data={chartData} />

      {/* Product Table */}
      <Text style={styles.sectionTitle}>Top Products by Revenue</Text>
      <DataTable headers={tableHeaders} rows={tableRows} />

      {/* Fixed Footer */}
      <View fixed style={styles.footer}>
        <Text style={styles.footerText}>Confidential - Internal Use Only</Text>
        <Text
          style={styles.footerText}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
        />
      </View>
    </Page>
  </Document>
);

// ── Render ─────────────────────────────────────────────────────
(async () => {
  await renderToFile(<ReportDocument />, "./sales-report.pdf");
  console.log("PDF saved to ./sales-report.pdf");
})();
