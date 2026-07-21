import prisma from "@/lib/prisma";
import { updateTheme } from "../actions";

export default async function AdminTheme() {
  const settings = await prisma.themeSettings.findFirst() || {
    theme: "LIGHT",
    buttonColorPrimary: "#8a7a6b",
    buttonColorHover: "#6b5c50",
  };

  return (
    <div>
      <h1 style={{ color: "var(--foreground)", marginBottom: "2rem" }}>Theme Settings</h1>

      <div className="glass" style={{ padding: "2rem", borderRadius: "12px", maxWidth: "600px" }}>
        <p style={{ marginBottom: "2rem", color: "var(--foreground)" }}>
          Update the global theme settings. These changes apply immediately to all users.
        </p>

        <form action={updateTheme} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Color Scheme</label>
            <select name="theme" defaultValue={settings.theme} style={{ width: "100%", padding: "0.75rem", borderRadius: "4px", border: "1px solid var(--card-border)" }}>
              <option value="LIGHT">Light Mode</option>
              <option value="DARK">Dark Mode</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Primary Button Color</label>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <input type="color" name="buttonColorPrimary" defaultValue={settings.buttonColorPrimary} style={{ width: "50px", height: "50px", cursor: "pointer", border: "none", padding: 0 }} />
              <input type="text" defaultValue={settings.buttonColorPrimary} readOnly style={{ border: "none", background: "transparent", color: "var(--foreground)" }} />
            </div>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Button Hover Color</label>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <input type="color" name="buttonColorHover" defaultValue={settings.buttonColorHover} style={{ width: "50px", height: "50px", cursor: "pointer", border: "none", padding: 0 }} />
              <input type="text" defaultValue={settings.buttonColorHover} readOnly style={{ border: "none", background: "transparent", color: "var(--foreground)" }} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }}>
            Save Theme Settings
          </button>
        </form>
      </div>
    </div>
  );
}
