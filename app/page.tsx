"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ─── Types ───────────────────────────────────────────────────────────────────

type NavItem = { label: string; icon: string; badge?: string };
type Coin = {
  name: string;
  symbol: string;
  price: string;
  change: string;
  up: boolean;
  color: string;
  bgColor: string;
};
type Order = {
  side: "BUY" | "SELL";
  pair: string;
  amount: string;
  status: "Filled" | "Partial" | "Cancelled";
};
type Allocation = { label: string; pct: number; color: string };

// ─── Data ────────────────────────────────────────────────────────────────────

const chartData = [
  { time: "Jan", price: 42000 },
  { time: "Feb", price: 45200 },
  { time: "Mar", price: 43800 },
  { time: "Apr", price: 51000 },
  { time: "May", price: 58400 },
  { time: "Jun", price: 67420 },
];

const coins: Coin[] = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "$67,420",
    change: "+2.3%",
    up: true,
    color: "#f7931a",
    bgColor: "rgba(247,147,26,0.12)",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,521",
    change: "-1.2%",
    up: false,
    color: "#627eea",
    bgColor: "rgba(98,126,234,0.12)",
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: "$182.4",
    change: "+5.7%",
    up: true,
    color: "#4ecdc4",
    bgColor: "rgba(78,205,196,0.12)",
  },
  {
    name: "BNB",
    symbol: "BNB",
    price: "$608.1",
    change: "+0.9%",
    up: true,
    color: "#f6a623",
    bgColor: "rgba(246,166,35,0.12)",
  },
];

const orders: Order[] = [
  { side: "BUY", pair: "BTC/USDT", amount: "0.023 BTC", status: "Filled" },
  { side: "SELL", pair: "ETH/USDT", amount: "1.5 ETH", status: "Partial" },
  { side: "BUY", pair: "SOL/USDT", amount: "12 SOL", status: "Filled" },
  { side: "SELL", pair: "BNB/USDT", amount: "2.0 BNB", status: "Cancelled" },
];

const allocations: Allocation[] = [
  { label: "BTC", pct: 50, color: "#7c6af7" },
  { label: "ETH", pct: 25, color: "#4ecdc4" },
  { label: "SOL", pct: 15, color: "#f6a623" },
  { label: "Other", pct: 10, color: "#f56565" },
];

const mainNav: NavItem[] = [
  { label: "Dashboard", icon: "⊞" },
  { label: "Trade", icon: "◈", badge: "Live" },
  { label: "Portfolio", icon: "◑" },
  { label: "Convert", icon: "⇄" },
];

const marketNav: NavItem[] = [
  { label: "Spot Market", icon: "₿" },
  { label: "Futures", icon: "↗" },
  { label: "DeFi", icon: "◈" },
];

const timeframes = ["1H", "4H", "1D", "1W"];

// ─── Sub-components ───────────────────────────────────────────────────────────

function Sidebar({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  return (
    <aside
      style={{
        width: 220,
        minWidth: 220,
        background: "#0d0f1a",
        borderRight: "1px solid #1e2130",
        display: "flex",
        flexDirection: "column",
        padding: "20px 0",
        minHeight: "100vh",
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "0 20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#7c6af7",
            boxShadow: "0 0 8px #7c6af7",
          }}
        />
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#7c6af7",
            letterSpacing: -0.5,
          }}
        >
          SyrMarkets
        </span>
      </div>

      <NavSection label="Main" />
      {mainNav.map((item) => (
        <NavLink
          key={item.label}
          item={item}
          active={active === item.label}
          onClick={() => setActive(item.label)}
        />
      ))}

      <NavSection label="Markets" />
      {marketNav.map((item) => (
        <NavLink
          key={item.label}
          item={item}
          active={active === item.label}
          onClick={() => setActive(item.label)}
        />
      ))}

      <NavSection label="Account" />
      <NavLink
        item={{ label: "History", icon: "◷" }}
        active={active === "History"}
        onClick={() => setActive("History")}
      />
      <NavLink
        item={{ label: "Settings", icon: "⚙" }}
        active={active === "Settings"}
        onClick={() => setActive("Settings")}
      />
    </aside>
  );
}

function NavSection({ label }: { label: string }) {
  return (
    <p
      style={{
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        color: "#3a4060",
        padding: "10px 20px 4px",
        marginTop: 4,
      }}
    >
      {label}
    </p>
  );
}

function NavLink({
  item,
  active,
  onClick,
}: {
  item: NavItem;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 20px",
        fontSize: 13,
        color: active ? "#a89cf7" : "#4a5568",
        background: active ? "rgba(124,106,247,0.08)" : "transparent",
        borderLeft: `2px solid ${active ? "#7c6af7" : "transparent"}`,
        border: "none",
        borderLeftWidth: 2,
        borderLeftStyle: "solid",
        borderLeftColor: active ? "#7c6af7" : "transparent",
        cursor: "pointer",
        width: "100%",
        textAlign: "left",
        transition: "all 0.15s",
      }}
    >
      <span style={{ fontSize: 15 }}>{item.icon}</span>
      {item.label}
      {item.badge && (
        <span
          style={{
            marginLeft: "auto",
            background: "#7c6af7",
            color: "white",
            fontSize: 10,
            padding: "2px 7px",
            borderRadius: 10,
            fontWeight: 600,
          }}
        >
          {item.badge}
        </span>
      )}
    </button>
  );
}

function Topbar() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 24px",
        background: "#0d0f1a",
        borderBottom: "1px solid #1e2130",
      }}
    >
      <p style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0" }}>
        Dashboard
      </p>
      <div
        style={{
          background: "#151829",
          border: "1px solid #2d3252",
          borderRadius: 8,
          padding: "8px 14px",
          fontSize: 13,
          color: "#4a5568",
          display: "flex",
          alignItems: "center",
          gap: 8,
          width: 220,
        }}
      >
        <span>🔍</span> Search coins...
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 32,
            height: 32,
            background: "#151829",
            border: "1px solid #2d3252",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 15,
            color: "#718096",
            position: "relative",
            cursor: "pointer",
          }}
        >
          🔔
          <div
            style={{
              position: "absolute",
              top: 6,
              right: 6,
              width: 6,
              height: 6,
              background: "#f6a623",
              borderRadius: "50%",
            }}
          />
        </div>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #7c6af7, #4ecdc4)",
            cursor: "pointer",
          }}
        />
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  change,
  up,
}: {
  label: string;
  value: string;
  change: string;
  up: boolean | null;
}) {
  return (
    <div
      style={{
        background: "#0d0f1a",
        border: "1px solid #1e2130",
        borderRadius: 12,
        padding: 16,
      }}
    >
      <p
        style={{
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "#4a5568",
          marginBottom: 8,
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: "#e2e8f0",
          letterSpacing: -0.5,
          marginBottom: 6,
        }}
      >
        {value}
      </p>
      <p
        style={{
          fontSize: 12,
          color: up === true ? "#4ecdc4" : up === false ? "#f56565" : "#4a5568",
        }}
      >
        {change}
      </p>
    </div>
  );
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { value: number }[] }) {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#151829",
          border: "1px solid #2d3252",
          borderRadius: 8,
          padding: "8px 12px",
          fontSize: 12,
          color: "#e2e8f0",
        }}
      >
        ${payload[0].value.toLocaleString()}
      </div>
    );
  }
  return null;
}

function ChartCard({ timeframe, setTimeframe }: { timeframe: string; setTimeframe: (t: string) => void }) {
  return (
    <div
      style={{
        background: "#0d0f1a",
        border: "1px solid #1e2130",
        borderRadius: 12,
        padding: 18,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <div>
          <p style={{ fontSize: 13, color: "#718096", marginBottom: 4 }}>
            BTC / USDT
          </p>
          <p
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#e2e8f0",
              letterSpacing: -1,
            }}
          >
            $67,420{" "}
            <span style={{ fontSize: 13, color: "#4ecdc4", fontWeight: 500 }}>
              +2.34%
            </span>
          </p>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              style={{
                fontSize: 11,
                padding: "4px 10px",
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
                background: timeframe === tf ? "#7c6af7" : "transparent",
                color: timeframe === tf ? "white" : "#718096",
                fontWeight: timeframe === tf ? 600 : 400,
              }}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c6af7" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c6af7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="time"
            tick={{ fill: "#4a5568", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#7c6af7"
            strokeWidth={2}
            fill="url(#colorPrice)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function CoinList() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <p
        style={{
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "#4a5568",
          marginBottom: 4,
        }}
      >
        Top Coins
      </p>
      {coins.map((coin) => (
        <div
          key={coin.symbol}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            background: "#0d0f1a",
            border: "1px solid #1e2130",
            borderRadius: 10,
            cursor: "pointer",
            transition: "border-color 0.15s",
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: coin.bgColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 700,
              color: coin.color,
              flexShrink: 0,
            }}
          >
            {coin.symbol.slice(0, 3)}
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>
              {coin.name}
            </p>
            <p style={{ fontSize: 11, color: "#4a5568" }}>{coin.symbol}</p>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>
              {coin.price}
            </p>
            <p
              style={{
                fontSize: 11,
                color: coin.up ? "#4ecdc4" : "#f56565",
              }}
            >
              {coin.change}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function RecentOrders() {
  const statusStyle: Record<Order["status"], React.CSSProperties> = {
    Filled: { background: "rgba(78,205,196,0.1)", color: "#4ecdc4" },
    Partial: { background: "rgba(246,166,35,0.1)", color: "#f6a623" },
    Cancelled: { background: "rgba(245,101,101,0.1)", color: "#f56565" },
  };

  return (
    <div
      style={{
        background: "#0d0f1a",
        border: "1px solid #1e2130",
        borderRadius: 12,
        padding: 18,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
        }}
      >
        <p style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>
          Recent Orders
        </p>
        <button
          style={{
            fontSize: 12,
            color: "#7c6af7",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          View all
        </button>
      </div>

      {orders.map((order, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "9px 0",
            borderBottom:
              i < orders.length - 1 ? "1px solid #1e2130" : "none",
            fontSize: 12,
          }}
        >
          <span
            style={{
              fontWeight: 600,
              color: order.side === "BUY" ? "#4ecdc4" : "#f56565",
              width: 36,
            }}
          >
            {order.side}
          </span>
          <span style={{ color: "#e2e8f0", flex: 1, paddingLeft: 8 }}>
            {order.pair}
          </span>
          <span style={{ color: "#718096" }}>{order.amount}</span>
          <span
            style={{
              marginLeft: 12,
              padding: "2px 10px",
              borderRadius: 20,
              fontSize: 10,
              fontWeight: 600,
              ...statusStyle[order.status],
            }}
          >
            {order.status}
          </span>
        </div>
      ))}
    </div>
  );
}

function AssetAllocation() {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div
      style={{
        background: "#0d0f1a",
        border: "1px solid #1e2130",
        borderRadius: 12,
        padding: 18,
      }}
    >
      <p
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: "#e2e8f0",
          marginBottom: 16,
        }}
      >
        Asset Allocation
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="90" height="90" viewBox="0 0 80 80">
          {allocations.map((a) => {
            const dash = (a.pct / 100) * circumference;
            const gap = circumference - dash;
            const el = (
              <circle
                key={a.label}
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke={a.color}
                strokeWidth="12"
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 40 40)"
              />
            );
            offset += dash;
            return el;
          })}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
          {allocations.map((a) => (
            <div
              key={a.label}
              style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: a.color,
                  flexShrink: 0,
                }}
              />
              <span style={{ color: "#718096", flex: 1 }}>{a.label}</span>
              <span style={{ fontWeight: 600, color: "#e2e8f0" }}>{a.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [timeframe, setTimeframe] = useState("1D");

  const stats = [
    { label: "Portfolio Value", value: "$84,320", change: "↑ +4.23% today", up: true as boolean | null },
    { label: "Total P&L", value: "+$12,840", change: "↑ +18.5% all time", up: true as boolean | null },
    { label: "Open Positions", value: "7", change: "3 long · 4 short", up: null },
    { label: "24h Volume", value: "$23.1K", change: "↓ -2.1% vs yesterday", up: false as boolean | null },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#0a0b0f",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        color: "#e2e8f0",
      }}
    >
      <Sidebar active={activeNav} setActive={setActiveNav} />

      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar />

        <main
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            padding: "20px 24px",
            flex: 1,
          }}
        >
          {/* Stats row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 12,
            }}
          >
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          {/* Chart + coin list */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 280px",
              gap: 16,
            }}
          >
            <ChartCard timeframe={timeframe} setTimeframe={setTimeframe} />
            <CoinList />
          </div>

          {/* Orders + allocation */}
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
          >
            <RecentOrders />
            <AssetAllocation />
          </div>
        </main>
      </div>
    </div>
  );
}