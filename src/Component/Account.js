import React from "react";

const AccountPage = () => {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 400, margin: "0 auto", padding: 16, background: "#fafbfa" }}>
      {/* Account Header */}
      <div style={{ background: "#f4f7ff", borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <strong style={{ fontSize: 18 }}>Prithviraj Jaiswal</strong>
        <div style={{ fontSize: 13, color: "#3e3e3e", marginTop: 2 }}>
          Place 2 more orders to unlock Plus Silver
        </div>
        <div style={{ fontSize: 12, color: "#606060", marginTop: 2 }}>
          <span style={{ color: "#5d7afd" }}><b>Explore Plus Silver &rarr;</b></span>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <button style={btnStyle}>Orders</button>
        <button style={btnStyle}>Wishlist</button>
        <button style={btnStyle}>Coupons</button>
        <button style={btnStyle}>Help Center</button>
      </div>

      {/* Email Update Banner */}
      <div style={{ background: "#fffbe0", borderRadius: 10, padding: 12, margin: "16px 0", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 15 }}>Add/Verify your Email</span>
        <button style={{ background: "#2979ff", color: "#fff", borderRadius: 6, border: "none", padding: "6px 14px", cursor: "pointer" }}>Update</button>
      </div>

      {/* Finance Options */}
      <SectionTitle>Finance Options</SectionTitle>
      <ItemRow title=" Personal Loan" subtitle="Instant Cash upto ₹10,00,000" />

      {/* Credit on UPI */}
      <SectionTitle>Credit on UPI</SectionTitle>
      <ItemRow title="superCard & superPay in 3" subtitle="Enjoy free credit and 3% cashback" />

      {/* Notifications */}
      <SectionTitle>Notifications</SectionTitle>
      <div style={{ padding: "6px 0 16px 0", borderBottom: "1px solid #eee" }}>Tap for latest updates and offers</div>

      {/* Recently Viewed Stores */}
      <SectionTitle>Recently Viewed Stores</SectionTitle>
      <div style={{ color: "#bdbdbd", paddingBottom: 20 }}>No recently viewed stores</div>

      {/* Bottom Navigation */}
      {/* <BottomNav /> */}
    </div>
  );
};

// --- Helper Components ---

const SectionTitle = ({ children }) => (
  <div style={{ color: "#606060", marginTop: 16, marginBottom: 6, fontSize: 13, fontWeight: 500 }}>
    {children}
  </div>
);

const ItemRow = ({ title, subtitle }) => (
  <div style={{ padding: "10px 0", borderBottom: "1px solid #eee" }}>
    <div style={{ fontWeight: 500 }}>{title}</div>
    <div style={{ fontSize: 12, color: "#949494" }}>{subtitle}</div>
  </div>
);

const btnStyle = {
  background: "#fff",
  border: "1px solid #ececec",
  borderRadius: 8,
  padding: "14px 5px",
  fontSize: 16,
  fontWeight: 500,
  cursor: "pointer",
};

// // Bottom Navigation
// function BottomNav() {
//   return (
//     <div style={{
//       display: "flex",
//       justifyContent: "space-around",
//       background: "#fff",
//       borderTop: "1px solid #e0e0e0",
//       position: "fixed",
//       bottom: 0,
//       left: 0,
//       width: "100%",
//       maxWidth: 400,
//       padding: "8px 0"
//     }}>
//       <NavItem label="Home" />
//       <NavItem label="Play" />
//       <NavItem label="Categories" />
//       <NavItem label="Account" active />
//       <NavItem label="Cart" badge={29} />
//     </div>
//   );
// }

function NavItem({ label, active, badge }) {
  return (
    <div style={{ textAlign: "center", color: active ? "#2979ff" : "#757575", fontWeight: active ? 600 : 400, position: "relative" }}>
      <div style={{ fontSize: 10 }}>{label}</div>
      {badge && (
        <span style={{
          position: "absolute",
          top: -6, right: "35%",
          background: "#e53935",
          color: "#fff", fontSize: 10,
          borderRadius: "50%",
          padding: "2px 7px",
          fontWeight: 700
        }}>{badge}</span>
      )}
    </div>
  );
}

export default AccountPage ;