"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("Project collaboration / Website enquiry");
  const [body, setBody] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard access is denied
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${
    body.trim() ? `&body=${encodeURIComponent(body.trim())}` : ""
  }`;

  return (
    <div className="grid min-w-0 gap-8 rounded-3xl border border-line bg-surface p-5 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
      <div className="min-w-0">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">Contact</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Let&apos;s build something practical and well-engineered.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          If you are looking for a working website, a full-stack web application, or want to walk through any of my
          private hackathon repositories, reach out directly by email or connect via GitHub and LinkedIn.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Website / Project Enquiry")}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
          >
            <MailIcon className="size-4" /> Email {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-bg px-4 text-sm font-semibold text-ink transition-colors hover:border-accent"
          >
            {copied ? (
              <>
                <CheckIcon className="size-4 text-live" /> Copied email
              </>
            ) : (
              <>
                <CopyIcon className="size-4" /> Copy address
              </>
            )}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 pt-4 text-sm font-semibold">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-ink hover:border-accent hover:text-accent"
          >
            <GitHubIcon className="size-4" /> GitHub <ArrowUpRightIcon className="size-3.5" />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-ink hover:border-accent hover:text-accent"
          >
            <LinkedInIcon className="size-4" /> LinkedIn <ArrowUpRightIcon className="size-3.5" />
          </a>
          <a
            href={profile.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-ink hover:border-accent hover:text-accent"
          >
            LeetCode <ArrowUpRightIcon className="size-3.5" />
          </a>
        </div>
      </div>

      <div className="min-w-0 rounded-2xl border border-line bg-bg p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold text-ink">Quick email draft</h3>
        <p className="mt-1 text-xs text-muted">
          Composes a message in your email client—no account or form backend required.
        </p>
        <div className="mt-4 space-y-3">
          <label className="block text-sm font-semibold text-ink">
            Subject
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1.5 min-h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm font-normal text-ink focus:border-accent focus:outline-none"
            />
          </label>
          <label className="block text-sm font-semibold text-ink">
            What would you like to discuss?
            <textarea
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Tell me what you are building, timeline, or which repository walkthrough you would like to see."
              className="mt-1.5 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm font-normal text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </label>
          <a
            href={mailtoHref}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 text-sm font-bold text-surface transition-colors hover:bg-accent hover:text-white dark:bg-accent dark:text-white dark:hover:bg-accent-hover"
          >
            <MailIcon className="size-4" /> Open in email app
          </a>
        </div>
      </div>
    </div>
  );
}
