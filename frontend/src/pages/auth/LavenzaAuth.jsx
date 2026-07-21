import React, { useState, useRef,useEffect } from "react";
import axios from "axios";
import logo from "./assets/logo.jpeg";
import model from "./assets/fashion_model.jpeg";
import handbag from "./assets/shopping-bag.jpg";
import heels from "./assets/heels.jpg";


import {
  Eye, EyeOff, Mail, Lock, User, Phone, MapPin, Camera,
  ShoppingBag, Heart, Package, ChevronRight, Check, X,
  Plus, Trash2, Shield, ShoppingCart, LogOut, LayoutDashboard,
  Settings as SettingsIcon, ArrowLeft
} from "lucide-react";

/* ----------------------------------------------------------------
   LAVENZA — Auth & Profile Module
   Palette: plum #6B2A8C, orchid #9B4FCC, lavender-50 #F6F0FB,
            blush #F2A7C0, ink #241B2E, slate #6B6178
   Display face: Poppins (rounded, confident) — matches the mark
   Body face:    Inter
------------------------------------------------------------------*/

const COLORS = {
  plum: "#5B2C87",
  orchid: "#8B3FC9",
  orchidLight: "#A566DB",
  lavender: "#F6F0FB",
  lavenderDeep: "#EDE0F7",
  blush: "#EE7BA8",
  ink: "#241B2E",
  slate: "#6B6178",
  line: "#E7DBF2",
};

const FONT_STACK = {
  display: "'Poppins', 'Segoe UI', sans-serif",
  body: "'Inter', 'Segoe UI', sans-serif",
};

function useToast() {
  const [toast, setToast] = useState(null);
  const fire = (msg, tone = "success") => {
    setToast({ msg, tone });
    window.clearTimeout(fire._t);
    fire._t = window.setTimeout(() => setToast(null), 2600);
  };
  return [toast, fire];
}

function Toast({ toast }) {
  if (!toast) return null;
  const good = toast.tone === "success";
  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        background: good ? COLORS.plum : "#B3261E",
        color: "#fff",
        padding: "12px 22px",
        borderRadius: 999,
        fontFamily: FONT_STACK.body,
        fontSize: 14,
        fontWeight: 500,
        boxShadow: "0 12px 28px rgba(91,44,135,0.35)",
        display: "flex",
        alignItems: "center",
        gap: 8,
        animation: "lv-drop .35s ease",
      }}
    >
      {good ? <Check size={16} /> : <X size={16} />}
      {toast.msg}
    </div>
  );
}

/* ---------------- Shared bits ---------------- */

function Logo({ dark = false, size = 34 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 10,
          background: `linear-gradient(145deg, ${COLORS.orchidLight}, ${COLORS.plum})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 6px 14px rgba(91,44,135,0.28)",
          flexShrink: 0,
        }}
      >
        <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
          <path d="M8 3c0 3-3 3-3 7 0 5 3 9 7 11 4-2 7-6 7-11 0-4-3-4-3-7-1 2-2 3-4 3S9 5 8 3Z"
            fill="#fff" opacity="0.95" />
        </svg>
      </div>
      <div style={{ lineHeight: 1.05 }}>
        <div style={{
          fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: size * 0.44,
          color: dark ? "#fff" : COLORS.ink, letterSpacing: 0.3,
        }}>LAVENZA</div>
        <div style={{
          fontFamily: FONT_STACK.body, fontSize: size * 0.22, color: dark ? "#E7D6F5" : COLORS.slate,
          letterSpacing: 0.5,
        }}>Fashion for You</div>
      </div>
    </div>
  );
}

function FieldShell({ label, icon: Icon, error, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{
        display: "block", fontFamily: FONT_STACK.body, fontSize: 13, fontWeight: 600,
        color: COLORS.ink, marginBottom: 6,
      }}>{label}</label>
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        border: `1.5px solid ${error ? "#D1445A" : COLORS.line}`,
        borderRadius: 12, padding: "11px 14px", background: "#fff",
        transition: "border-color .15s",
      }}>
        {Icon && <Icon size={16} color={COLORS.slate} style={{ flexShrink: 0 }} />}
        {children}
      </div>
      {error && (
        <div style={{ fontFamily: FONT_STACK.body, fontSize: 12, color: "#D1445A", marginTop: 5 }}>
          {error}
        </div>
      )}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, type = "text", error }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        border: "none", outline: "none", flex: 1, fontFamily: FONT_STACK.body,
        fontSize: 14, color: COLORS.ink, background: "transparent",
      }}
    />
  );
}

function PrimaryButton({ children, onClick, full = true, type = "button", disabled }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: full ? "100%" : "auto",
        padding: "13px 20px",
        borderRadius: 12,
        border: "none",
        background: disabled ? "#C9B3DE" : `linear-gradient(120deg, ${COLORS.orchid}, ${COLORS.plum})`,
        color: "#fff",
        fontFamily: FONT_STACK.display,
        fontWeight: 600,
        fontSize: 14.5,
        cursor: disabled ? "not-allowed" : "pointer",
        boxShadow: disabled ? "none" : "0 10px 22px rgba(91,44,135,0.28)",
        transition: "transform .12s, box-shadow .12s",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      }}
      onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = "scale(0.98)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
  );
}

function SocialButton({ label, children }) {
  return (
    <button
      type="button"
      style={{
        width: "100%", padding: "11px 16px", borderRadius: 12,
        border: `1.5px solid ${COLORS.line}`, background: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
        fontFamily: FONT_STACK.body, fontWeight: 500, fontSize: 13.5, color: COLORS.ink,
        cursor: "pointer",
      }}
    >
      {children}
      {label}
    </button>
  );
}

function PasswordStrength({ value }) {
  const score = [
    value.length >= 8,
    /[A-Z]/.test(value),
    /[0-9]/.test(value),
    /[^A-Za-z0-9]/.test(value),
  ].filter(Boolean).length;
  const labels = ["Weak", "Fair", "Good", "Strong"];
  const tone = ["#D1445A", "#E0983D", "#3D9E6B", COLORS.plum];
  if (!value) return null;
  return (
    <div style={{ marginTop: -8, marginBottom: 16 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{
            flex: 1, height: 4, borderRadius: 4,
            background: i < score ? tone[Math.max(score - 1, 0)] : COLORS.line,
          }} />
        ))}
      </div>
      <span style={{ fontFamily: FONT_STACK.body, fontSize: 11.5, color: COLORS.slate }}>
        {score > 0 ? labels[score - 1] : ""}
      </span>
    </div>
  );
}

/* ---------------- Side panel (brand art) shared by login/register ---------------- */

function BrandPanel({ heading, sub }) {
  return (
    <div style={{
      flex: 1,
      background: `radial-gradient(circle at 30% 20%, ${COLORS.orchidLight}22, transparent 55%), linear-gradient(155deg, ${COLORS.lavender}, ${COLORS.lavenderDeep})`,
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "56px 48px", position: "relative", overflow: "hidden",
      minHeight: 420,
    }}>
      <svg style={{ position: "absolute", top: -30, right: -30, opacity: 0.5 }} width="220" height="220" viewBox="0 0 200 200">
        <path d="M100 20c30 0 55 25 55 55s-25 55-55 55-55-25-55-55 25-55 55-55Z" fill="none" stroke={COLORS.orchidLight} strokeWidth="1.5" opacity="0.4" />
        <path d="M100 45c22 0 40 18 40 40s-18 40-40 40-40-18-40-40 18-40 40-40Z" fill="none" stroke={COLORS.orchid} strokeWidth="1.5" opacity="0.3" />
      </svg>
      <div
  style={{
    position: "relative",
    zIndex: 1,
    maxWidth: 380,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  }}
>
  <img
    src={logo}
    alt="Lavenza Logo"
    style={{
      width: 180,
      marginBottom: 25,
    }}
    
  />
  <img
  src={model}
  alt="Fashion Model"
  style={{
    width: "100%",
    maxWidth: 300,
    marginBottom: 25,
    objectFit: "contain",
  }}
/>
        <div style={{
          fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: 30,
          color: COLORS.ink, lineHeight: 1.15, marginBottom: 14,
        }}>{heading}</div>
        <p style={{
          fontFamily: FONT_STACK.display, fontSize: 14.5, color: COLORS.slate, lineHeight: 1.6, marginBottom: 26,textAlign: "center",
        }}>{sub}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {["Outfit picks tuned to your skin tone & size", "Track every order in one clean view", "Checkout secured end to end"].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%", background: COLORS.orchid,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}><Check size={12} color="#fff" /></div>
              <span style={{ fontFamily: FONT_STACK.body, fontSize: 13.5, color: COLORS.ink }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- LOGIN ---------------- */

function LoginPage({ onNavigate, onLoggedIn, fire }) {
  const [role, setRole] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});

  const submit = async () => {

  const e = {};

  if (!/^\S+@\S+\.\S+$/.test(email))
    e.email = "Enter a valid email address";

  if (password.length < 6)
    e.password = "Password must be at least 6 characters";

  setErrors(e);

  if (Object.keys(e).length !== 0) return;

  try {

    const response = await axios.post(
      "http://localhost/lavenza_backend/lavenza-auth/backend/api/login.php",
      {
        email: email,
        password: password
      }
    );

    if (response.data.status) {

      fire("Welcome back!");

      // Save user details
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // Go to profile/dashboard
      onLoggedIn(response.data.user);

    } else {

      alert(response.data.message);

    }

  } catch (error) {

    console.error(error);

    alert("Unable to connect to the server.");

  }

};

  return (
    <div style={{
      minHeight: "100%", display: "flex", background: "#fff", fontFamily: FONT_STACK.body,
      borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 60px rgba(91,44,135,0.12)",
    }}>
      <BrandPanel
        heading="Smart fashion made simple."
        sub="Log in to pick up where you left off — your wishlist, orders and style profile are waiting."
      />
      <div style={{ flex: 1, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 340 }}>
        <div style={{ marginBottom: 26 }}>
          <div style={{ fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: 24, color: COLORS.ink }}>Welcome back!</div>
          <div style={{ fontSize: 13.5, color: COLORS.slate, marginTop: 4 }}>Login to your account</div>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 22 }}>
          {[{ key: "customer", label: "Customer", icon: User }, { key: "admin", label: "Admin", icon: Shield }].map((r) => (
            <button
              key={r.key}
              onClick={() => setRole(r.key)}
              style={{
                flex: 1, padding: "10px 12px", borderRadius: 12, cursor: "pointer",
                border: role === r.key ? "none" : `1.5px solid ${COLORS.line}`,
                background: role === r.key ? `linear-gradient(120deg, ${COLORS.orchid}, ${COLORS.plum})` : "#fff",
                color: role === r.key ? "#fff" : COLORS.ink,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                fontFamily: FONT_STACK.body, fontWeight: 600, fontSize: 13.5,
              }}
            >
              <r.icon size={15} /> {r.label}
            </button>
          ))}
        </div>

        <FieldShell label="Email Address" icon={Mail} error={errors.email}>
          <TextInput value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
        </FieldShell>

        <FieldShell label="Password" icon={Lock} error={errors.password}>
          <TextInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            type={showPw ? "text" : "password"}
          />
          <button type="button" onClick={() => setShowPw((s) => !s)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}>
            {showPw ? <EyeOff size={16} color={COLORS.slate} /> : <Eye size={16} color={COLORS.slate} />}
          </button>
        </FieldShell>

        <div style={{ textAlign: "right", marginBottom: 18 }}>
          <a style={{ fontSize: 12.5, color: COLORS.orchid, fontWeight: 600, cursor: "pointer", textDecoration: "none" }}>Forgot Password?</a>
        </div>

        <PrimaryButton onClick={submit}>Login</PrimaryButton>

        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "18px 0" }}>
          <div style={{ flex: 1, height: 1, background: COLORS.line }} />
          <span style={{ fontSize: 12, color: COLORS.slate }}>or</span>
          <div style={{ flex: 1, height: 1, background: COLORS.line }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <SocialButton label="Continue with Google">
            <svg width="16" height="16" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.9 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6 29.6 4 24 4c-7.4 0-13.8 4.1-17.1 10.1z"/><path fill="#4CAF50" d="M24 44c5.5 0 10.4-1.9 14.2-5.1l-6.6-5.4C29.6 35.4 26.9 36 24 36c-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9.9 39.7 16.4 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.6 5.4c-.5.4 6.8-5 6.8-15 0-1.3-.1-2.7-.4-3.4z"/></svg>
          </SocialButton>
          <SocialButton label="Continue with Facebook">
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07z"/></svg>
          </SocialButton>
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13 }}>
          <span style={{ color: COLORS.slate }}>Don't have an account? </span>
          <a onClick={() => onNavigate("register")} style={{ color: COLORS.orchid, fontWeight: 700, cursor: "pointer" }}>Sign Up</a>
        </div>
      </div>
    </div>
  );
}

/* ---------------- REGISTER ---------------- */

function RegisterPage({ onNavigate, fire }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

 const submit = async () => {

  const e = {};

  if (form.name.trim().length < 2)
    e.name = "Enter your full name";

  if (!/^\S+@\S+\.\S+$/.test(form.email))
    e.email = "Enter a valid email address";

  if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "")))
    e.phone = "Enter a valid 10-digit phone number";

  if (form.password.length < 8)
    e.password = "Use at least 8 characters";

  if (form.confirm !== form.password)
    e.confirm = "Passwords don't match";

  if (!agree)
    e.agree = "Please accept the Terms to continue";

  setErrors(e);

  if (Object.keys(e).length !== 0) return;

  try {

    const response = await axios.post(
      "http://localhost/lavenza_backend/lavenza-auth/backend/api/register.php",
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password
      }
    );

    if (response.data.status) {

      fire("Account created successfully!");

      onNavigate("login");

    } else {

      alert(response.data.message);

    }

  } catch (error) {

    console.error(error);

    alert("Cannot connect to PHP server.");

  }

};

  return (
    <div style={{
      minHeight: "100%", display: "flex", background: "#fff", fontFamily: FONT_STACK.body,
      borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 60px rgba(91,44,135,0.12)",
    }}>
      <BrandPanel
        heading="Find your fit, effortlessly."
        sub="Create an account to unlock smart outfit suggestions tailored to your skin tone, size and style."
      />
      <div style={{ flex: 1, padding: "40px 44px", display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 340 }}>
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: 24, color: COLORS.ink }}>Create your account</div>
          <div style={{ fontSize: 13.5, color: COLORS.slate, marginTop: 4 }}>Join Lavenza and shop smarter</div>
        </div>

        <FieldShell label="Full Name" icon={User} error={errors.name}>
          <TextInput value={form.name} onChange={set("name")} placeholder="Enter your full name" />
        </FieldShell>

        <FieldShell label="Email Address" icon={Mail} error={errors.email}>
          <TextInput value={form.email} onChange={set("email")} placeholder="Enter your email" />
        </FieldShell>

        <FieldShell label="Phone Number" icon={Phone} error={errors.phone}>
          <TextInput value={form.phone} onChange={set("phone")} placeholder="10-digit mobile number" />
        </FieldShell>

        <FieldShell label="Password" icon={Lock} error={errors.password}>
          <TextInput value={form.password} onChange={set("password")} placeholder="Create a password" type={showPw ? "text" : "password"} />
          <button type="button" onClick={() => setShowPw((s) => !s)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}>
            {showPw ? <EyeOff size={16} color={COLORS.slate} /> : <Eye size={16} color={COLORS.slate} />}
          </button>
        </FieldShell>
        <PasswordStrength value={form.password} />

        <FieldShell label="Confirm Password" icon={Lock} error={errors.confirm}>
          <TextInput value={form.confirm} onChange={set("confirm")} placeholder="Re-enter your password" type={showPw ? "text" : "password"} />
        </FieldShell>

        <label style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 18, cursor: "pointer" }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3, accentColor: COLORS.orchid }} />
          <span style={{ fontSize: 12.5, color: COLORS.slate, lineHeight: 1.5 }}>
            I agree to Lavenza's <span style={{ color: COLORS.orchid, fontWeight: 600 }}>Terms of Service</span> and <span style={{ color: COLORS.orchid, fontWeight: 600 }}>Privacy Policy</span>.
          </span>
        </label>
        {errors.agree && <div style={{ fontSize: 12, color: "#D1445A", marginTop: -12, marginBottom: 14 }}>{errors.agree}</div>}

        <PrimaryButton onClick={submit}>Create Account</PrimaryButton>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13 }}>
          <span style={{ color: COLORS.slate }}>Already have an account? </span>
          <a onClick={() => onNavigate("login")} style={{ color: COLORS.orchid, fontWeight: 700, cursor: "pointer" }}>Log In</a>
        </div>
      </div>
    </div>
  );
}

/* ---------------- PROFILE MANAGEMENT ---------------- */

const SKIN_TONES = ["#F3D5B5", "#E0AC69", "#C68642", "#8D5524", "#4A2C1B"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function Sidebar({ active, user }) {
  const items = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "orders", label: "My Orders", icon: Package },
    { key: "wishlist", label: "Wishlist", icon: Heart },
    { key: "addresses", label: "Addresses", icon: MapPin },
    { key: "profile", label: "Profile", icon: User },
    { key: "settings", label: "Settings", icon: SettingsIcon },
  ];
  return (
    <div style={{
      width: 220, background: `linear-gradient(180deg, ${COLORS.plum}, #3E1E63)`,
      borderRadius: "20px 0 0 20px", padding: "26px 16px", display: "flex", flexDirection: "column",
      color: "#fff", flexShrink: 0,
    }}>
      <div style={{ marginBottom: 30, paddingLeft: 6 }}><Logo dark size={30} /></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {items.map((it) => (
          <div key={it.key} style={{
            display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 10,
            background: active === it.key ? "rgba(255,255,255,0.14)" : "transparent",
            fontFamily: FONT_STACK.body, fontSize: 13.5, fontWeight: 500,
            cursor: "pointer", color: active === it.key ? "#fff" : "#D8C4EE",
          }}>
            <it.icon size={16} /> {it.label}
          </div>
        ))}
      </div>
      <div style={{ marginTop: "auto", paddingTop: 20 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 10,
          fontFamily: FONT_STACK.body, fontSize: 13.5, color: "#D8C4EE", cursor: "pointer",
        }}><LogOut size={16} /> Logout</div>
      </div>
    </div>
  );
}

function StatChip({ icon: Icon, label, value, tone }) {
  return (
    <div style={{
      flex: 1, background: "#fff", borderRadius: 16, padding: "16px 18px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      border: `1px solid ${COLORS.line}`,
    }}>
      <div>
        <div style={{ fontSize: 12, color: COLORS.slate, fontFamily: FONT_STACK.body }}>{label}</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.ink, fontFamily: FONT_STACK.display }}>{value}</div>
      </div>
      <div style={{
        width: 42, height: 42, borderRadius: 12, background: tone,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}><Icon size={19} color="#fff" /></div>
    </div>
  );
}

function ProfileTab({ profile, setProfile, fire }) {
  const [local, setLocal] = useState(profile);
  const [errors, setErrors] = useState({});
  const fileRef = useRef(null);
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    setLocal((prev) => ({
      ...prev,
      fullname: user.fullname,
      email: user.email,
      phone: user.phone,
      dob: user.dob || "",
      skinTone: user.skinTone || "",
      size: user.size || "",
      style: user.style || ""
    }));
  }
}, []);

  const set = (k) => (e) => setLocal((f) => ({ ...f, [k]: e.target.value }));

  const handleAvatar = (e) => {
    const file = e.target.files?.[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  const save = () => {
    const e = {};

    if (local.name.trim().length < 2)
        e.name = "Enter your full name";

    if (!/^\S+@\S+\.\S+$/.test(local.email))
        e.email = "Enter a valid email address";

    if (!/^\d{10}$/.test(local.phone.replace(/\D/g, "")))
        e.phone = "Enter a valid phone number";

    setErrors(e);

    if (Object.keys(e).length === 0) {
        setProfile(local);
        fire("Profile updated successfully");
    }
};


  return (
    <div>
      <div style={{
        background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.line}`,
        padding: 24, marginBottom: 20, display: "flex", alignItems: "center", gap: 20,
      }}>
        <div style={{ position: "relative" }}>
          <div style={{
            width: 84, height: 84, borderRadius: "50%",
            background: avatar ? `url(${avatar}) center/cover` : `linear-gradient(140deg, ${COLORS.orchidLight}, ${COLORS.plum})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: FONT_STACK.display, fontSize: 28, fontWeight: 700, color: "#fff",
          }}>
            {!avatar && (local.name?.[0]?.toUpperCase() || "A")}
          </div>
          <button
            onClick={() => fileRef.current?.click()}
            style={{
              position: "absolute", bottom: -2, right: -2, width: 28, height: 28, borderRadius: "50%",
              background: COLORS.orchid, border: "2px solid #fff", display: "flex",
              alignItems: "center", justifyContent: "center", cursor: "pointer",
            }}
          ><Camera size={13} color="#fff" /></button>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatar} style={{ display: "none" }} />
        </div>
        <div>
          <div style={{ fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: 19, color: COLORS.ink }}>{local.name || "Your Name"}</div>
          <div style={{ fontFamily: FONT_STACK.body, fontSize: 13, color: COLORS.slate }}>{local.email || "you@email.com"}</div>
          <div style={{
            marginTop: 8, display: "inline-block", padding: "3px 12px", borderRadius: 999,
            background: COLORS.lavenderDeep, color: COLORS.plum, fontSize: 11.5, fontWeight: 600,
            fontFamily: FONT_STACK.body,
          }}>Member since 2024</div>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.line}`, padding: 24, marginBottom: 20 }}>
        <div style={{ fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: 15.5, color: COLORS.ink, marginBottom: 16 }}>Personal Information</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <FieldShell label="Full Name" icon={User} error={errors.name}>
            <TextInput value={local.name} onChange={set("name")} placeholder="Full name" />
          </FieldShell>
          <FieldShell label="Email Address" icon={Mail} error={errors.email}>
            <TextInput value={local.email} onChange={set("email")} placeholder="Email" />
          </FieldShell>
          <FieldShell label="Phone Number" icon={Phone} error={errors.phone}>
            <TextInput value={local.phone} onChange={set("phone")} placeholder="Phone" />
          </FieldShell>
          <FieldShell label="Date of Birth" icon={User}>
            <TextInput value={local.dob} onChange={set("dob")} placeholder="DD/MM/YYYY" />
          </FieldShell>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.line}`, padding: 24, marginBottom: 20 }}>
        <div style={{ fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: 15.5, color: COLORS.ink, marginBottom: 4 }}>Style Preferences</div>
        <div style={{ fontFamily: FONT_STACK.body, fontSize: 12.5, color: COLORS.slate, marginBottom: 18 }}>
          Helps us tailor smart outfit suggestions for you.
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontFamily: FONT_STACK.body, fontSize: 13, fontWeight: 600, color: COLORS.ink, marginBottom: 8 }}>Skin Tone</div>
          <div style={{ display: "flex", gap: 10 }}>
            {SKIN_TONES.map((tone) => (
              <button key={tone} onClick={() => setLocal((f) => ({ ...f, skinTone: tone }))}
                style={{
                  width: 30, height: 30, borderRadius: "50%", background: tone, cursor: "pointer",
                  border: local.skinTone === tone ? `3px solid ${COLORS.plum}` : "3px solid transparent",
                  boxShadow: "0 0 0 1px " + COLORS.line,
                }} />
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontFamily: FONT_STACK.body, fontSize: 13, fontWeight: 600, color: COLORS.ink, marginBottom: 8 }}>Size</div>
          <div style={{ display: "flex", gap: 8 }}>
            {SIZES.map((s) => (
              <button key={s} onClick={() => setLocal((f) => ({ ...f, size: s }))}
                style={{
                  width: 38, height: 34, borderRadius: 9, cursor: "pointer",
                  fontFamily: FONT_STACK.body, fontWeight: 600, fontSize: 12.5,
                  border: local.size === s ? "none" : `1.5px solid ${COLORS.line}`,
                  background: local.size === s ? `linear-gradient(120deg, ${COLORS.orchid}, ${COLORS.plum})` : "#fff",
                  color: local.size === s ? "#fff" : COLORS.ink,
                }}>{s}</button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontFamily: FONT_STACK.body, fontSize: 13, fontWeight: 600, color: COLORS.ink, marginBottom: 8 }}>Style</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Casual", "Party", "Formal", "Ethnic"].map((s) => (
              <button key={s} onClick={() => setLocal((f) => ({ ...f, style: s }))}
                style={{
                  padding: "8px 16px", borderRadius: 9, cursor: "pointer",
                  fontFamily: FONT_STACK.body, fontWeight: 600, fontSize: 12.5,
                  border: local.style === s ? "none" : `1.5px solid ${COLORS.line}`,
                  background: local.style === s ? `linear-gradient(120deg, ${COLORS.orchid}, ${COLORS.plum})` : "#fff",
                  color: local.style === s ? "#fff" : COLORS.ink,
                }}>{s}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
        <button onClick={() => setLocal(profile)} style={{
          padding: "12px 20px", borderRadius: 12, border: `1.5px solid ${COLORS.line}`, background: "#fff",
          fontFamily: FONT_STACK.body, fontWeight: 600, fontSize: 13.5, color: COLORS.ink, cursor: "pointer",
        }}>Discard Changes</button>
        <PrimaryButton full={false} onClick={save}>Save Changes</PrimaryButton>
      </div>
    </div>
  );
}

function AddressesTab({ addresses, setAddresses, fire }) {
  const [form, setForm] = useState({ label: "Home", line: "", city: "", pin: "" });
  const [adding, setAdding] = useState(false);
  const [errors, setErrors] = useState({});

  const add = () => {
    const e = {};
    if (!form.line.trim()) e.line = "Enter street address";
    if (!form.city.trim()) e.city = "Enter city";
    if (!/^\d{6}$/.test(form.pin)) e.pin = "Enter a valid 6-digit PIN code";
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setAddresses((a) => [...a, { ...form, id: Date.now() }]);
      setForm({ label: "Home", line: "", city: "", pin: "" });
      setAdding(false);
      fire("Address added");
    }
  };

  const remove = (id) => {
    setAddresses((a) => a.filter((x) => x.id !== id));
    fire("Address removed");
  };

  return (
    <div>
      {addresses.map((addr) => (
        <div key={addr.id} style={{
          background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.line}`, padding: 18,
          marginBottom: 12, display: "flex", alignItems: "flex-start", gap: 14,
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10, background: COLORS.lavenderDeep,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}><MapPin size={16} color={COLORS.plum} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_STACK.display, fontWeight: 600, fontSize: 14, color: COLORS.ink }}>{addr.label}</div>
            <div style={{ fontFamily: FONT_STACK.body, fontSize: 13, color: COLORS.slate, marginTop: 2 }}>
              {addr.line}, {addr.city} — {addr.pin}
            </div>
          </div>
          <button onClick={() => remove(addr.id)} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <Trash2 size={16} color="#D1445A" />
          </button>
        </div>
      ))}

      {adding ? (
        <div style={{ background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.line}`, padding: 20, marginTop: 8 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {["Home", "Work", "Other"].map((l) => (
              <button key={l} onClick={() => setForm((f) => ({ ...f, label: l }))} style={{
                padding: "7px 14px", borderRadius: 8, cursor: "pointer",
                border: form.label === l ? "none" : `1.5px solid ${COLORS.line}`,
                background: form.label === l ? COLORS.plum : "#fff",
                color: form.label === l ? "#fff" : COLORS.ink,
                fontFamily: FONT_STACK.body, fontSize: 12.5, fontWeight: 600,
              }}>{l}</button>
            ))}
          </div>
          <FieldShell label="Street Address" icon={MapPin} error={errors.line}>
            <TextInput value={form.line} onChange={(e) => setForm((f) => ({ ...f, line: e.target.value }))} placeholder="House no, street, area" />
          </FieldShell>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <FieldShell label="City" error={errors.city}>
              <TextInput value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} placeholder="City" />
            </FieldShell>
            <FieldShell label="PIN Code" error={errors.pin}>
              <TextInput value={form.pin} onChange={(e) => setForm((f) => ({ ...f, pin: e.target.value }))} placeholder="6-digit PIN" />
            </FieldShell>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <PrimaryButton full={false} onClick={add}>Save Address</PrimaryButton>
            <button onClick={() => { setAdding(false); setErrors({}); }} style={{
              padding: "12px 20px", borderRadius: 12, border: `1.5px solid ${COLORS.line}`, background: "#fff",
              fontFamily: FONT_STACK.body, fontWeight: 600, fontSize: 13.5, color: COLORS.ink, cursor: "pointer",
            }}>Cancel</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setAdding(true)} style={{
          width: "100%", padding: "14px", borderRadius: 14, border: `1.5px dashed ${COLORS.orchid}`,
          background: COLORS.lavender, color: COLORS.plum, fontFamily: FONT_STACK.body, fontWeight: 600,
          fontSize: 13.5, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}><Plus size={16} /> Add New Address</button>
      )}
    </div>
  );
}

function SecurityTab({ fire }) {
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState({});

  const update = () => {
    const e = {};
    if (!pw.current) e.current = "Enter your current password";
    if (pw.next.length < 8) e.next = "New password must be at least 8 characters";
    if (pw.confirm !== pw.next) e.confirm = "Passwords don't match";
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setPw({ current: "", next: "", confirm: "" });
      fire("Password updated successfully");
    }
  };

  return (
    <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.line}`, padding: 24 }}>
      <div style={{ fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: 15.5, color: COLORS.ink, marginBottom: 16 }}>Change Password</div>
      <FieldShell label="Current Password" icon={Lock} error={errors.current}>
        <TextInput type="password" value={pw.current} onChange={(e) => setPw((f) => ({ ...f, current: e.target.value }))} placeholder="Enter current password" />
      </FieldShell>
      <FieldShell label="New Password" icon={Lock} error={errors.next}>
        <TextInput type="password" value={pw.next} onChange={(e) => setPw((f) => ({ ...f, next: e.target.value }))} placeholder="Enter new password" />
      </FieldShell>
      <FieldShell label="Confirm New Password" icon={Lock} error={errors.confirm}>
        <TextInput type="password" value={pw.confirm} onChange={(e) => setPw((f) => ({ ...f, confirm: e.target.value }))} placeholder="Re-enter new password" />
      </FieldShell>
      <PrimaryButton full={false} onClick={update}>Update Password</PrimaryButton>
    </div>
  );
}

function ProfileDashboard({ user, onLogout, fire }) {
  const [tab, setTab] = useState("profile");
  const [profile, setProfile] = useState({
    name: user?.name ? user.name[0].toUpperCase() + user.name.slice(1) : "Ananya Singh",
    email: user?.email || "ananya.singh@email.com",
    phone: "9876543210",
    dob: "",
    skinTone: SKIN_TONES[2],
    size: "M",
    style: "Casual",
  });
  const [addresses, setAddresses] = useState([
    { id: 1, label: "Home", line: "221B, Rose Garden Apartments", city: "Ratnapura", pin: "700045" },
  ]);

  const tabs = [
    { key: "profile", label: "Profile" },
    { key: "addresses", label: "Addresses" },
    { key: "security", label: "Security" },
  ];

  return (
    <div style={{
      display: "flex", background: COLORS.lavender, borderRadius: 20, overflow: "hidden",
      boxShadow: "0 20px 60px rgba(91,44,135,0.12)", minHeight: 640,
    }}>
      <Sidebar active="profile" user={profile} />
      <div style={{ flex: 1, padding: "28px 32px", overflowY: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
          <div>
            <button onClick={onLogout} style={{
              display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
              color: COLORS.slate, fontFamily: FONT_STACK.body, fontSize: 12.5, cursor: "pointer", marginBottom: 6,
            }}><ArrowLeft size={13} /> Back to login</button>
            <div style={{ fontFamily: FONT_STACK.display, fontWeight: 700, fontSize: 22, color: COLORS.ink }}>
              Account Settings
            </div>
            <div style={{ fontFamily: FONT_STACK.body, fontSize: 13, color: COLORS.slate }}>
              Manage your personal details, addresses and security
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, marginBottom: 22 }}>
          <StatChip icon={ShoppingBag} label="Total Orders" value="24" tone={COLORS.orchid} />
          <StatChip icon={Heart} label="Wishlist Items" value="12" tone={COLORS.blush} />
          <StatChip icon={ShoppingCart} label="Cart Items" value="3" tone="#E0983D" />
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 20, borderBottom: `1.5px solid ${COLORS.line}` }}>
          {tabs.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              padding: "10px 18px", background: "none", border: "none", cursor: "pointer",
              fontFamily: FONT_STACK.body, fontWeight: 600, fontSize: 13.5,
              color: tab === t.key ? COLORS.plum : COLORS.slate,
              borderBottom: tab === t.key ? `2.5px solid ${COLORS.plum}` : "2.5px solid transparent",
              marginBottom: -1.5,
            }}>{t.label}</button>
          ))}
        </div>

        {tab === "profile" && <ProfileTab profile={profile} setProfile={setProfile} fire={fire} />}
        {tab === "addresses" && <AddressesTab addresses={addresses} setAddresses={setAddresses} fire={fire} />}
        {tab === "security" && <SecurityTab fire={fire} />}
      </div>
    </div>
  );
}

/* ---------------- ROOT ---------------- */

export default function LavenzaAuth() {
  const [view, setView] = useState("login"); // login | register | profile
  const [user, setUser] = useState(null);
  const [toast, fire] = useToast();

  return (
    <div style={{
      minHeight: "100vh", background: `linear-gradient(160deg, #FBF8FD, ${COLORS.lavender})`,
      padding: "36px 20px", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: FONT_STACK.body,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
        @keyframes lv-drop { from { opacity:0; transform: translate(-50%,-10px);} to { opacity:1; transform: translate(-50%,0);} }
        input::placeholder { color: #A79BB5; }
      `}</style>
      <Toast toast={toast} />

      <div style={{ width: "100%", maxWidth: view === "profile" ? 1080 : 900 }}>
        {view === "login" && (
          <LoginPage
            onNavigate={setView}
            fire={fire}
            onLoggedIn={(u) => { setUser(u); setView("profile"); }}
          />
        )}
        {view === "register" && <RegisterPage onNavigate={setView} fire={fire} />}
        {view === "profile" && (
          <ProfileDashboard user={user} fire={fire} onLogout={() => { setUser(null); setView("login"); }} />
        )}
      </div>
    </div>
  );
}
