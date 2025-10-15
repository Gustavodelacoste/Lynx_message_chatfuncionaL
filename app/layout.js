// app/layout.js
import "../styles/chat.module.css";

export const metadata = {
  title: "Lynx Message",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
