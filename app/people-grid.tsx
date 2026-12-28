"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { useEffect, useState } from "react";
import { leadership, team, type Person } from "./content";
import styles from "./page.module.css";

function ProfileDetails({ person }: { person: Person }) {
  return (
    <div>
      <h3>{person.name}</h3>
      <p>{person.role}</p>
      {person.prior && <small>Previously at {person.prior}</small>}
    </div>
  );
}

export default function PeopleGrid({ leaders }: { leaders: boolean }) {
  const people = leaders ? leadership : team;
  const folder = leaders ? "leadership" : "team";
  // Keep the last profile in place while the preview shrinks on release.
  const [preview, setPreview] = useState<Person | null>(null);
  const [held, setHeld] = useState(false);

  function show(person: Person) {
    setPreview(person);
    setHeld(true);
  }

  function release() {
    setHeld(false);
  }

  useEffect(() => {
    if (!held) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") release();
    }
    window.addEventListener("blur", release);
    window.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", release);
    return () => {
      window.removeEventListener("blur", release);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", release);
    };
  }, [held]);

  return (
    <>
      <ul className={styles.people}>
        {people.map(person => (
          <li key={person.id}>
            <button type="button" className={styles.enlarge}
              aria-label={`Press and hold to enlarge ${person.name}’s profile`}
              aria-pressed={held && preview === person}
              onPointerDown={event => {
                if (event.button !== 0 || !event.isPrimary) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                show(person);
              }}
              onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
              onBlur={held && preview === person ? release : undefined}
              onKeyDown={event => {
                if (event.key === " " || event.key === "Enter") {
                  event.preventDefault();
                  if (!event.repeat) show(person);
                }
              }}
              onKeyUp={event => {
                if (event.key === " " || event.key === "Enter") release();
              }}
            >
              {leaders && <ZoomIn size={18} aria-hidden />}
            </button>
            <div className={styles.photo}>
              <Image src={`/${folder}/${person.id}.webp`} alt="" width={118} height={118} className={styles[person.id]} />
              {person.linkedin ? (
                <a aria-label={`${person.name} on LinkedIn`} href={`https://www.linkedin.com/in/${person.linkedin}/`} target="_blank" rel="noopener noreferrer">in</a>
              ) : (
                <span aria-hidden="true">in</span>
              )}
            </div>
            <ProfileDetails person={person} />
          </li>
        ))}
      </ul>
      <div className={styles.preview} aria-hidden="true" data-open={held}>
        <div className={styles.previewCard}>
          {preview && (
            <>
              <Image src={`/${folder}/${preview.id}.webp`} alt="" width={320} height={320}
                loading="eager" className={styles[preview.id]} />
              <ProfileDetails person={preview} />
            </>
          )}
        </div>
      </div>
    </>
  );
}
