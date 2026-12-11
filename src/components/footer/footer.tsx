import React from 'react';

import NextLink from 'next/link';

import { Container } from '@/lib/ui';
import { FULL_NAME } from '@/config';
import { to } from '@/routing';

const linkClassName =
  'text-sm text-base-text-weak transition-colors hover:text-base-text-strong sm:text-base';

const EXTERNAL_LINKS = [
  { href: 'https://www.yahoo.com/', label: 'Yahoo' },
  { href: 'https://von-stone-eight.vercel.app/', label: 'VON Stone' },
];

export function Footer() {
  return (
    <footer className="border-t border-base-border">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Footer navigation" className="flex items-center gap-6">
          <NextLink href={to.blog()} className={linkClassName}>
            Blog
          </NextLink>
          <NextLink href={to.projects()} className={linkClassName}>
            Projects
          </NextLink>
          <NextLink href={to.aboutMe()} className={linkClassName}>
            About
          </NextLink>
        </nav>

        <nav aria-label="External links" className="flex items-center gap-6">
          {EXTERNAL_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </Container>

      <Container className="pb-8">
        <p className="text-sm text-base-text-subtle">
          © {new Date().getFullYear()} {FULL_NAME}
        </p>
      </Container>
    </footer>
  );
}
