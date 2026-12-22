import { ImageResponse } from "next/og";

export const alt = "أكوا زمزم لتكنولوجيا معالجة المياه - فلاتر مياه في مصر";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

async function loadCairoFont(weight: number) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Cairo:wght@${weight}&display=swap`,
    {
      headers: {
        // User-Agent that returns TTF
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    }
  ).then((res) => res.text());

  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match?.[1]) {
    throw new Error("Could not find Cairo font URL");
  }
  return fetch(match[1]).then((res) => res.arrayBuffer());
}

export default async function Image() {
  const [cairoBold, cairoRegular] = await Promise.all([
    loadCairoFont(700),
    loadCairoFont(400),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row-reverse",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "60px 70px",
          background: "linear-gradient(135deg, #062f3a 0%, #0f5f6a 50%, #1aa39a 100%)",
          color: "white",
          fontFamily: "Cairo",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -80,
            left: -60,
            width: 320,
            height: 320,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.06)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            right: 300,
            width: 360,
            height: 360,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.05)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            justifyContent: "center",
            width: "68%",
            textAlign: "right",
          }}
        >
          <div
            style={{
              fontSize: 34,
              color: "#bae6fd",
              marginBottom: 14,
              display: "flex",
            }}
          >
            شركة أكوا زمزم لتكنولوجيا معالجة المياه
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.1,
              marginBottom: 18,
              display: "flex",
            }}
          >
            مياه نضيفة.. لصحة عيلتك
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#e0f2fe",
              lineHeight: 1.6,
              marginBottom: 28,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <span>تركيب فلاتر مياه • صيانة دورية • تغيير شمعات أصلية</span>
            <span>نوصلك لحد باب بيتك في كل محافظات مصر</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.14)",
              border: "2px solid rgba(255,255,255,0.28)",
              borderRadius: 999,
              padding: "14px 30px",
              fontSize: 34,
              fontWeight: 700,
              color: "#ffffff",
              direction: "ltr",
            }}
          >
            01022897551
          </div>
        </div>

        <div
          style={{
            width: "28%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="280" height="340" viewBox="0 0 280 340" fill="none">
            <defs>
              <linearGradient id="drop" x1="90" y1="30" x2="180" y2="300" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" stopOpacity="0.98" />
                <stop offset="1" stopColor="#BAE6FD" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path
              d="M140 30C134 30 128.5 32.5 124.5 37.2C105 60.5 35 148 35 208C35 274 81 320 140 320C199 320 245 274 245 208C245 148 175 60.5 155.5 37.2C151.5 32.5 146 30 140 30Z"
              fill="url(#drop)"
            />
            <path
              d="M92 220C100 248 122 266 148 268"
              stroke="#38BDF8"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="175" cy="150" r="14" fill="white" fillOpacity="0.7" />
          </svg>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Cairo",
          data: cairoRegular,
          weight: 400,
          style: "normal",
        },
        {
          name: "Cairo",
          data: cairoBold,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );
}
