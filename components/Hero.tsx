"use client";
import Image from "next/image";
import profileImage from "@/public/profile-enhanced.jpg";
import styles from "./Hero.module.css";
export default function Hero() {
    return (
        <section id="hero" className={styles.hero} onPointerMove={(event) => { if (event.pointerType !== "mouse") return; const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width - 0.5) * 30}px`); event.currentTarget.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height - 0.5) * 30}px`); }} onPointerLeave={(event) => { event.currentTarget.style.removeProperty("--mx"); event.currentTarget.style.removeProperty("--my"); }}>
            <div className={styles.scene} aria-hidden="true">
                <div className={styles.arch} /><div className={styles.orbit} /><div className={styles.sphere} /><div className={styles.floor} />
                </div>
                <div className={styles.content}>
                    <p className={styles.eyebrow}>ANUBRATA CHATTERJEE / SOFTWARE ENGINEER</p>
                    <h1>Software<br /><span>Engineer<span className={styles.dot}>.</span></span></h1>
                    <p className={styles.description}>Building robust, scalable backend systems with clean, responsive user interfaces.</p>
                    <div className={styles.actions}>
                        <a className={styles.primary} href="#projects">Show My Work <span aria-hidden="true">↗</span></a>
                        <a className={styles.secondary} href="#contact">Contact Me <span aria-hidden="true">↗</span></a>
                        </div>
                        </div>
                        <div className={styles.portrait}><Image src={profileImage} alt="Anubrata Chatterjee" priority sizes="(max-width: 768px) 54vw, 280px" /></div>
                        <div className={styles.bottom}><span>PORTFOLIO / 01</span><a href="#about">SCROLL TO EXPLORE ↓</a><span>SOFTWARE &amp; SYSTEMS</span></div>
                        </section>
    )
}