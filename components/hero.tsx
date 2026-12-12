import Link from "next/link";
import { PodName } from "@/components/pod-name";

/** First screen: the name as a small cluster you can break, then what Jack does. */
export function Hero() {
  return <section className="home-hero container" aria-labelledby="hero-title">
    <p className="hero-hello">Jack Devlin, platform engineer at Loweconex.</p>
    <PodName>
      <div className="hero-copy">
        <h1 id="hero-title">I build the tools behind the software.<br />Then I run them.</h1>
        <div className="hero-actions"><a href="#work" className="button-primary">See the work</a><Link href="/about" className="button-outline">About me</Link><a href="/cv.pdf" download="jack-devlin-cv.pdf" className="button-outline">CV</a></div>
      </div>
    </PodName>
  </section>;
}
