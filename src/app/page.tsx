import "./home.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import AppDownload from "@/components/AppDownload";
import Blog from "@/components/Blog";
import GitHub from "@/components/GitHub";
import Values from "@/components/Values";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <main>
        <section className="home-container home-launch" aria-labelledby="app-launch-title">
          <div className="home-launch-content">
            <p className="home-launch-brand">老吴咖啡实验室 <span>v1.0</span></p>
            <h2 id="app-launch-title">基本应用软件</h2>
            <p className="home-launch-date">
              <time dateTime="2026-11-20">2026年11月20日</time> 正式上线
            </p>
            <ul className="home-launch-products" aria-label="应用">
              <li><strong>LabStudio</strong> · 桌面端</li>
              <li><strong>LabApps</strong> · 移动端</li>
            </ul>
            <ul className="home-launch-features" aria-label="功能">
              <li>博客阅读</li>
              <li>AI 助手</li>
              <li>私信交流</li>
              <li>小程序</li>
            </ul>
            <a className="home-launch-link" href="#download">
              查看应用 <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <Hero />
        <Services />
        <AppDownload />
        <GitHub />
        <Blog />
        <Values />
      </main>
      <Footer />
    </div>
  );
}
