import Image from "next/image";
import Container from "@/app/components/container";
import SectionHeading from "@/app/components/section-heading";
import SkillsList from "@/app/components/skills-list";
import TextLink from "@/app/components/text-link";
import { education, coursework, experiences } from "@/lib/profile";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Software engineer at CoStar Group and 2026 UVA Computer Science graduate, interested in backend systems, fintech and automation.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: "About | Samuel Glasscock",
    description:
      "Background, interests, and what I value when building software.",
  },
};

// Display order and labels for the coursework groups in lib/profile.ts
const courseGroups: [keyof typeof coursework, string][] = [
  ["computerScience", "Computer Science"],
  ["math", "Math"],
  ["business", "Business / Finance"],
];

// A "ledger" row: a narrow key column (group name or dates) beside the content.
// Shared by Coursework and Experience so their left edges line up.
const ledgerRow =
  "grid gap-x-10 gap-y-1 border-t border-border py-5 first:border-t-0 first:pt-1 sm:grid-cols-[11rem_minmax(0,1fr)]";
const ledgerKey =
  "font-stretch-[82%] text-base leading-[1.6] font-bold text-muted-foreground tabular-nums";

export default function AboutPage() {
  return (
    <Container>
      <h1 className="pt-12 pb-9">About me</h1>

      {/* Essay beside a rail holding the photo and education */}
      <div className="grid items-start gap-x-10 gap-y-8 pb-14 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16">
        <div className="space-y-[1.1rem] [&>p]:max-w-[62ch]">
          <p>
            By day, I&apos;m an Associate Software Engineer at CoStar Group in
            Nashville, building and maintaining backend services and APIs for
            STR, CoStar&apos;s hospitality data business. Backend work has
            always been where I feel most at home, and I find fulfillment in
            working on systems that others rely on.
          </p>
          <p>
            I studied Computer Science at UVA, with a minor in Commerce that
            turned a curiosity about finance into a lasting interest. Two
            representative projects of my experiences are: my{" "}
            <TextLink href={education.thesis.href} external>
              CS Capstone
            </TextLink>
            , a turn-based simulator for learning system design, and my{" "}
            <TextLink href={education.thesis.href} external>
              STS Thesis
            </TextLink>
            , where I investigated governance powers in Decentralized Autonomous
            Organizations (DAOs), using CityDAO as a case study.
          </p>
          <p>
            For 2 years, I was a Teaching Assistant for UVA&apos;s Software
            Engineering course (CS3240), where I guided student teams through
            their semester-long projects and assisted in general student
            understanding. Leading multiple teams (10-15 students) each semester
            showed me what it takes to guide a technical team toward its
            deliverables over a whole semester, and has made me a better
            teammate and leader in the process.
          </p>
          <p>
            I&apos;m drawn to novel experiences and enjoy the challenge of
            learning. I endeavor to continuously learn, and thus am usually deep
            into the exploration of a new area of computer science that I am
            relatively unfamiliar with, and am always seeking paths to
            complement my current understanding in such a broad and captivating
            field.
          </p>
          <p>
            Outside of work, I play guitar and bass, explore lots of music, and
            also usually have a side project going on that addresses a real
            world need that I&apos;m encountering.
          </p>
        </div>

        <aside className="grid items-start gap-6 sm:max-md:grid-cols-[10rem_minmax(0,1fr)]">
          <Image
            src="/headshot.jpeg"
            alt="Samuel Glasscock, arms crossed, under the arches of a colonnade"
            width={800}
            height={1200}
            sizes="(min-width: 768px) 240px, 176px"
            className="aspect-[4/5] h-auto w-full max-w-44 object-cover object-bottom md:max-w-60"
          />
          <section>
            <h2 className="mb-3 border-t-[3px] border-foreground pt-3 text-2xl">
              Education
            </h2>
            <p className="font-bold">{education.school}</p>
            <p>{education.degree}</p>
            <p className="mt-1.5">
              <TextLink href={education.thesis.href} external>
                {education.thesis.label}
              </TextLink>
            </p>
            <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">
              {education.location}, {education.gradDate}
            </p>
          </section>
        </aside>
      </div>

      <section className="pb-14">
        <SectionHeading title="Skills" />
        <SkillsList wide />
      </section>

      <section className="pb-14">
        <SectionHeading title="Experience" />
        <ul>
          {experiences.map((exp) => (
            <li key={exp.role + exp.org} className={ledgerRow}>
              <p className={ledgerKey}>{exp.timeframe}</p>
              <div>
                <h3 className="text-[1.375rem] leading-[1.2]">{exp.role}</h3>
                <p className="mt-0.5 font-semibold">{exp.org}</p>
                {exp.about && (
                  <p className="mt-2.5 max-w-[65ch]">{exp.about}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Last on the page on purpose: academic background for anyone who wants the deeper dive */}
      <section className="pb-14">
        <SectionHeading title="Selected Coursework" />
        <div>
          {courseGroups.map(([key, label]) => (
            <div key={key} className={ledgerRow}>
              <h3 className={ledgerKey}>{label}</h3>
              {/* .run-in (globals.css) sets the list as running text with " / " between items */}
              <ul className="run-in font-stretch-[92%]">
                {coursework[key].map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
