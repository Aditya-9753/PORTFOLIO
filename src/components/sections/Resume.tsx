import { useState } from 'react'
import { Download, Eye, EyeOff, ExternalLink, FileText, LoaderCircle } from 'lucide-react'
import { profile } from '../../data/profile'
import { Button, ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Section, SectionHeading } from '../ui/SectionHeading'

export function Resume() {
  const [showPreview, setShowPreview] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const { resume } = profile

  return (
    <Section id="resume">
      <SectionHeading
        id="resume" index="08"
        eyebrow="Resume"
        title={
          <>
            The one-page <span className="text-gradient">version.</span>
          </>
        }
        description="Experience, projects, skills, education and certifications in a recruiter-friendly PDF."
      />

      <Reveal>
        <div className="surface overflow-hidden rounded-[var(--radius-card)]">
          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-violet/25 to-blue/15 text-violet ring-1 ring-white/10" aria-hidden="true">
                <FileText size={24} />
              </span>
              <div>
                <h3 className="font-semibold text-fg">{resume.fileName}</h3>
                <p className="mt-0.5 text-sm text-fg-subtle">PDF · 1 page · Updated {resume.updated}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={resume.href} download={resume.fileName} icon={<Download size={17} />} iconPosition="start">
                Download Resume
              </ButtonLink>
              {/* Inline PDF preview is unreliable on phones, so small screens get "open in new tab" instead. */}
              <Button
                variant="secondary"
                onClick={() => setShowPreview((v) => !v)}
                aria-expanded={showPreview}
                aria-controls="resume-preview"
                icon={showPreview ? <EyeOff size={17} /> : <Eye size={17} />}
                iconPosition="start"
                className="max-md:hidden"
              >
                {showPreview ? 'Hide preview' : 'Preview'}
              </Button>
              <ButtonLink
                href={resume.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                icon={<ExternalLink size={16} />}
                iconPosition="start"
                className="md:hidden"
              >
                Open PDF
              </ButtonLink>
            </div>
          </div>

          {showPreview && (
            <div id="resume-preview" className="relative hidden border-t border-white/8 bg-ink-950/60 p-3 md:block sm:p-4">
              {!loaded && (
                <div className="absolute inset-0 grid place-items-center text-sm text-fg-muted" role="status">
                  <span className="flex items-center gap-2">
                    <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                    Loading preview…
                  </span>
                </div>
              )}
              <iframe
                src={`${resume.href}#view=FitH`}
                title="Aditya Tiwari resume preview"
                onLoad={() => setLoaded(true)}
                className="h-[78vh] max-h-[1100px] min-h-[560px] w-full rounded-xl bg-white"
              />
              <p className="mt-3 text-center text-xs text-fg-subtle">
                Preview not showing?{' '}
                <a href={resume.href} target="_blank" rel="noopener noreferrer" className="text-violet underline-offset-4 hover:underline">
                  Open the PDF in a new tab
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  )
}
