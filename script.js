@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');

:root {
  --bg: #f3f6ff;
  --ink: #17213c;
  --muted: #6d7893;
  --purple: #6558e8;
  --purple-dark: #5144d3;
  --cyan: #25c6d7;
  --card: #ffffff;
  --line: #e5e9f5;
  --shadow: 0 18px 50px rgba(37, 48, 94, .09);
}
* { box-sizing: border-box; }
body {
  margin: 0;
  color: var(--ink);
  background:
    radial-gradient(circle at 10% 5%, rgba(101,88,232,.13), transparent 28rem),
    radial-gradient(circle at 90% 15%, rgba(37,198,215,.12), transparent 25rem),
    var(--bg);
  font-family: 'DM Sans', Arial, sans-serif;
}
.hero {
  text-align: center;
  padding: 58px 20px 76px;
  color: white;
  background: linear-gradient(125deg, #302b83 0%, #6255df 55%, #26bccc 100%);
  border-radius: 0 0 42px 42px;
  box-shadow: 0 14px 35px rgba(54, 57, 153, .2);
}
.hero-tag { font-size: 11px; letter-spacing: 3px; font-weight: 700; opacity: .85; }
h1 {
  margin: 13px 0 4px;
  font: 700 clamp(38px, 7vw, 64px)/1.05 'Space Grotesk', sans-serif;
  letter-spacing: 2px;
}
h1 span { color: #8ff5f0; }
.subtitle { margin: 12px 0 0; color: rgba(255,255,255,.86); font-size: 17px; }
.container { width: min(940px, calc(100% - 32px)); margin: -35px auto 55px; position: relative; }
.participant-section, .challenge-section, .export-section, .admin-section {
  background: var(--card);
