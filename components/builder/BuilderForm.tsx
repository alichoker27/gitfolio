/**
 * components/builder/BuilderForm.tsx
 * ─────────────────────────────────────────────────────────────
 * Multi-step portfolio builder form.
 * Left panel of the split-screen builder UI.
 * Manages all form state and step navigation.
 */

"use client";

import { useState, useCallback } from "react";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, SectionLabel } from "@/components/ui/Card";
import { StepNav, STEPS } from "@/components/builder/StepNav";
import type {
  PortfolioData,
  FormStep,
  Theme,
  Project,
} from "@/types/portfolio";

// ── Default data ───────────────────────────────────────────────

export const defaultPortfolioData: PortfolioData = {
  name: "",
  title: "",
  bio: "",
  skills: [],
  projects: [],
  socialLinks: { github: "", linkedin: "", twitter: "", website: "" },
  theme: "minimal",
  customCSS: "",
};

// ── Theme options ──────────────────────────────────────────────

const THEME_OPTIONS: {
  id: Theme;
  label: string;
  description: string;
  gradient: string;
}[] = [
  {
    id: "minimal",
    label: "Minimal",
    description: "Clean & professional",
    gradient: "from-slate-100 to-slate-200",
  },
  {
    id: "dark",
    label: "Dark",
    description: "Developer aesthetic",
    gradient: "from-slate-800 to-slate-900",
  },
  {
    id: "gradient",
    label: "Gradient",
    description: "Modern & colorful",
    gradient: "from-blue-500 to-violet-600",
  },
  {
    id: "classic",
    label: "Classic",
    description: "Corporate & formal",
    gradient: "from-blue-900 to-blue-800",
  },
  {
    id: "neo",
    label: "Neo Tech",
    description: "Cyberpunk & futuristic",
    gradient: "from-cyan-500 to-emerald-400",
  },
  {
    id: "aerospace",
    label: "Aerospace",
    description: "Cinematic & spatial",
    gradient: "from-indigo-900 via-slate-900 to-black",
  },
];

// ── CSS Snippets ───────────────────────────────────────────────

const CSS_SNIPPETS = [
  {
    label: "Soft Shadows",
    code: ".project, .skill { box-shadow: 0 8px 30px rgba(0,0,0,0.06); border: none !important; }",
  },
  {
    label: "Pill Elements",
    code: ".skill, a, .role { border-radius: 9999px !important; } .project { border-radius: 24px !important; }",
  },
  {
    label: "Large Typography",
    code: "body { font-size: 110%; } h1 { font-size: 3.5rem !important; }",
  },
  {
    label: "Neon Hover",
    code: ".project:hover, .skill:hover { box-shadow: 0 0 20px currentColor; transform: scale(1.03) !important; z-index: 10; }",
  },
  {
    label: "Glassmorphism Cards",
    code: ".project { background: rgba(255, 255, 255, 0.1) !important; backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.3) !important; }",
  },
];

// ── Props ──────────────────────────────────────────────────────

interface BuilderFormProps {
  data: PortfolioData;
  onChange: (data: PortfolioData) => void;
  onSave: () => Promise<void>;
  isSaving: boolean;
  onTogglePreview?: () => void;
}

// ── Component ──────────────────────────────────────────────────

export function BuilderForm({
  data,
  onChange,
  onSave,
  isSaving,
  onTogglePreview,
}: BuilderFormProps) {
  const [currentStep, setCurrentStep] = useState<FormStep>("basic");
  const [skillInput, setSkillInput] = useState("");
  const [newProject, setNewProject] = useState<Project>({
    title: "",
    description: "",
    url: "",
    repoUrl: "",
    techStack: [],
  });
  const [techInput, setTechInput] = useState("");

  // ── Helpers ──────────────────────────────────────────────────

  const update = useCallback(
    (partial: Partial<PortfolioData>) => onChange({ ...data, ...partial }),
    [data, onChange],
  );

  const currentStepIndex = STEPS.findIndex((s) => s.id === currentStep);
  const isLastStep = currentStepIndex === STEPS.length - 1;
  const isFirstStep = currentStepIndex === 0;

  function goNext() {
    if (!isLastStep) setCurrentStep(STEPS[currentStepIndex + 1].id);
  }
  function goPrev() {
    if (!isFirstStep) setCurrentStep(STEPS[currentStepIndex - 1].id);
  }

  // ── Skills handlers ───────────────────────────────────────────

  function addSkill() {
    const trimmed = skillInput.trim();
    if (!trimmed || data.skills.includes(trimmed) || data.skills.length >= 30)
      return;
    update({ skills: [...data.skills, trimmed] });
    setSkillInput("");
  }

  function removeSkill(skill: string) {
    update({ skills: data.skills.filter((s) => s !== skill) });
  }

  // ── Project handlers ──────────────────────────────────────────

  function addTech() {
    const trimmed = techInput.trim();
    if (!trimmed || newProject.techStack.includes(trimmed)) return;
    setNewProject((p) => ({ ...p, techStack: [...p.techStack, trimmed] }));
    setTechInput("");
  }

  function removeTech(tech: string) {
    setNewProject((p) => ({
      ...p,
      techStack: p.techStack.filter((t) => t !== tech),
    }));
  }

  function addProject() {
    if (!newProject.title.trim() || !newProject.description.trim()) return;
    update({ projects: [...data.projects, newProject] });
    setNewProject({
      title: "",
      description: "",
      url: "",
      repoUrl: "",
      techStack: [],
    });
    setTechInput("");
  }

  function removeProject(index: number) {
    update({ projects: data.projects.filter((_, i) => i !== index) });
  }

  // ── Render steps ──────────────────────────────────────────────

  function renderStep() {
    switch (currentStep) {
      // ── Basic Info ──
      case "basic":
        return (
          <div className="flex flex-col gap-5">
            <Input
              label="Full Name"
              required
              placeholder="e.g. Ali Shoker"
              value={data.name}
              onChange={(e) => update({ name: e.target.value })}
              maxLength={100}
              showCount
            />
            <Input
              label="Job Title"
              required
              placeholder="e.g. Full Stack Developer"
              value={data.title}
              onChange={(e) => update({ title: e.target.value })}
              maxLength={100}
              showCount
            />
            <Textarea
              label="Bio"
              required
              placeholder="Write a short description about yourself, your experience, and what you're passionate about..."
              value={data.bio}
              onChange={(e) => update({ bio: e.target.value })}
              rows={5}
              maxLength={1000}
              showCount
              helperText="Keep it concise 2 to 4 sentences works best."
            />
          </div>
        );

      // ── Skills ──
      case "skills":
        return (
          <div className="flex flex-col gap-5">
            <div className="flex gap-2">
              <Input
                placeholder="e.g. TypeScript, React, Node.js"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addSkill())
                }
                helperText="Press Enter or click Add to add a skill"
              />
              <Button
                onClick={addSkill}
                variant="secondary"
                disabled={!skillInput.trim() || data.skills.length >= 30}
                className="shrink-0 self-start mt-0"
              >
                Add
              </Button>
            </div>

            {/* Suggested Skills */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Suggested
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  "React",
                  "TypeScript",
                  "Node.js",
                  "Tailwind CSS",
                  "Next.js",
                  "MongoDB",
                ].map((skill) => (
                  <button
                    key={skill}
                    onClick={() => {
                      if (
                        !data.skills.includes(skill) &&
                        data.skills.length < 30
                      ) {
                        update({ skills: [...data.skills, skill] });
                      }
                    }}
                    disabled={
                      data.skills.includes(skill) || data.skills.length >= 30
                    }
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 hover:-translate-y-0.5 hover:shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:-translate-y-0 disabled:hover:shadow-none"
                  >
                    + {skill}
                  </button>
                ))}
              </div>
            </div>

            {data.skills.length > 0 && (
              <div>
                <SectionLabel>
                  Added skills ({data.skills.length}/30)
                </SectionLabel>
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                      <button
                        onClick={() => removeSkill(skill)}
                        className="text-blue-400 hover:text-blue-700 transition-colors"
                        aria-label={`Remove ${skill}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {data.skills.length === 0 && (
              <p className="text-sm text-slate-400 text-center py-6 border-2 border-dashed border-slate-200 rounded-lg">
                No skills added yet type above and press Enter
              </p>
            )}
          </div>
        );

      // ── Projects ──
      case "projects":
        return (
          <div className="flex flex-col gap-5">
            {/* Add project form */}
            <Card>
              <CardHeader
                title="Add a Project"
                description="Fill in the details and click Add Project"
              />
              <div className="flex flex-col gap-4">
                <Input
                  label="Project Title"
                  required
                  placeholder="e.g. Portfolio Builder"
                  value={newProject.title}
                  onChange={(e) =>
                    setNewProject((p) => ({ ...p, title: e.target.value }))
                  }
                  maxLength={100}
                />
                <Textarea
                  label="Description"
                  required
                  placeholder="What does this project do? What problem does it solve?"
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject((p) => ({
                      ...p,
                      description: e.target.value,
                    }))
                  }
                  rows={3}
                  maxLength={500}
                />
                <Input
                  label="Live Demo URL"
                  placeholder="https://my-project.vercel.app"
                  value={newProject.url}
                  onChange={(e) =>
                    setNewProject((p) => ({ ...p, url: e.target.value }))
                  }
                />
                <Input
                  label="GitHub Repo URL"
                  placeholder="https://github.com/username/project"
                  value={newProject.repoUrl}
                  onChange={(e) =>
                    setNewProject((p) => ({ ...p, repoUrl: e.target.value }))
                  }
                />

                {/* Tech stack */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Tech Stack</label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        placeholder="e.g. React, TypeScript"
                        value={techInput}
                        onChange={(e) => setTechInput(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && (e.preventDefault(), addTech())
                        }
                      />
                    </div>
                    <Button
                      onClick={addTech}
                      variant="secondary"
                      disabled={!techInput.trim()}
                      className="shrink-0 self-start mt-0"
                    >
                      Add
                    </Button>
                  </div>

                  {/* Suggested Tech Stack */}
                  <div className="flex flex-col gap-2 mt-3">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Suggested
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "React",
                        "Next.js",
                        "TypeScript",
                        "Tailwind CSS",
                        "Node.js",
                        "MongoDB",
                      ].map((tech) => (
                        <button
                          key={tech}
                          onClick={(e) => {
                            e.preventDefault();
                            if (!newProject.techStack.includes(tech)) {
                              setNewProject((p) => ({ ...p, techStack: [...p.techStack, tech] }));
                            }
                          }}
                          disabled={newProject.techStack.includes(tech)}
                          className="inline-flex items-center px-2 py-1 rounded-full text-[11px] font-medium bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 hover:-translate-y-0.5 hover:shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:-translate-y-0 disabled:hover:shadow-none"
                        >
                          + {tech}
                        </button>
                      ))}
                    </div>
                  </div>

                  {newProject.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {newProject.techStack.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs"
                        >
                          {t}
                          <button
                            onClick={() => removeTech(t)}
                            className="hover:text-red-500"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <Button
                  onClick={addProject}
                  disabled={
                    !newProject.title.trim() ||
                    !newProject.description.trim() ||
                    data.projects.length >= 10
                  }
                  fullWidth
                >
                  + Add Project
                </Button>
              </div>
            </Card>

            {/* Project list */}
            {data.projects.length > 0 && (
              <div>
                <SectionLabel>
                  Added projects ({data.projects.length}/10)
                </SectionLabel>
                <div className="flex flex-col gap-2">
                  {data.projects.map((project, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-800 truncate">
                          {project.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {project.description}
                        </p>
                      </div>
                      <button
                        onClick={() => removeProject(i)}
                        className="text-slate-400 hover:text-red-500 transition-colors shrink-0 text-lg leading-none"
                        aria-label={`Remove ${project.title}`}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      // ── Social Links ──
      case "social":
        return (
          <div className="flex flex-col gap-5">
            <Input
              label="GitHub"
              placeholder="https://github.com/username"
              value={data.socialLinks.github ?? ""}
              onChange={(e) =>
                update({
                  socialLinks: { ...data.socialLinks, github: e.target.value },
                })
              }
            />
            <Input
              label="LinkedIn"
              placeholder="https://linkedin.com/in/username"
              value={data.socialLinks.linkedin ?? ""}
              onChange={(e) =>
                update({
                  socialLinks: {
                    ...data.socialLinks,
                    linkedin: e.target.value,
                  },
                })
              }
            />
            <Input
              label="Twitter / X"
              placeholder="https://twitter.com/username"
              value={data.socialLinks.twitter ?? ""}
              onChange={(e) =>
                update({
                  socialLinks: { ...data.socialLinks, twitter: e.target.value },
                })
              }
            />
            <Input
              label="Personal Website"
              placeholder="https://yourwebsite.com"
              value={data.socialLinks.website ?? ""}
              onChange={(e) =>
                update({
                  socialLinks: { ...data.socialLinks, website: e.target.value },
                })
              }
            />
          </div>
        );

      // ── Theme ──
      case "theme":
        return (
          <div className="flex flex-col gap-5">
            <SectionLabel>Choose your theme</SectionLabel>
            <div className="grid grid-cols-2 gap-3">
              {THEME_OPTIONS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => update({ theme: t.id })}
                  className={[
                    "relative flex flex-col overflow-hidden rounded-xl border-2 transition-all duration-150 text-left",
                    data.theme === t.id
                      ? "border-blue-500 shadow-md shadow-blue-100"
                      : "border-slate-200 hover:border-slate-300",
                  ].join(" ")}
                  aria-pressed={data.theme === t.id}
                >
                  {/* Theme preview swatch */}
                  <div
                    className={`h-16 w-full bg-gradient-to-br ${t.gradient}`}
                  />
                  {/* Theme label */}
                  <div className="p-3 bg-white">
                    <p className="text-sm font-semibold text-slate-800">
                      {t.label}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {t.description}
                    </p>
                  </div>
                  {/* Selected checkmark */}
                  {data.theme === t.id && (
                    <span className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Custom CSS */}
            <div className="mt-2">
              <Textarea
                label="Custom CSS (optional)"
                placeholder="/* Add your own CSS overrides here */&#10;body { font-family: 'Your Font', sans-serif; }"
                value={data.customCSS ?? ""}
                onChange={(e) => update({ customCSS: e.target.value })}
                rows={5}
                maxLength={5000}
                showCount
                helperText="Advanced: override any theme styles with custom CSS."
              />
              
              <div className="mt-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Or pick a ready-to-use snippet
                </p>
                <div className="flex flex-wrap gap-2">
                  {CSS_SNIPPETS.map((snippet) => (
                    <button
                      key={snippet.label}
                      onClick={() => {
                        const currentVal = data.customCSS || "";
                        if (!currentVal.includes(snippet.code)) {
                          update({
                            customCSS: currentVal
                              ? currentVal + "\n\n/* " + snippet.label + " */\n" + snippet.code
                              : "/* " + snippet.label + " */\n" + snippet.code,
                          });
                        }
                      }}
                      className="inline-flex items-center px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 border border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 hover:-translate-y-0.5 transition-all"
                      title={snippet.code}
                    >
                      + {snippet.label}
                    </button>
                  ))}
                  
                  {data.customCSS && (
                    <button
                      onClick={() => update({ customCSS: "" })}
                      className="inline-flex items-center px-2.5 py-1.5 rounded-md text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-colors ml-auto"
                    >
                      Clear CSS
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  }

  // ── Main render ───────────────────────────────────────────────

  return (
    <div className="flex flex-col h-full">
      {/* ── Header ── */}
      <div className="px-5 h-20 border-b border-slate-200 bg-white shrink-0 flex flex-col justify-center">
        <h2 className="text-base font-semibold text-slate-900">
          Portfolio Builder
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Fill in your details to generate your portfolio
        </p>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Step navigator */}
        <div className="w-44 shrink-0 border-r border-slate-100 bg-slate-50 p-3 overflow-y-auto flex flex-col justify-between">
          <StepNav currentStep={currentStep} onStepClick={setCurrentStep} />
          
          {onTogglePreview && (
            <button
              onClick={onTogglePreview}
              className="mt-8 lg:hidden w-full bg-slate-900 text-white rounded-xl px-4 py-3 shadow-md flex flex-col items-center justify-center gap-1.5 font-semibold text-[11px] uppercase tracking-wider hover:bg-slate-800 transition-all active:scale-95 border border-slate-700"
            >
              <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              See Preview
            </button>
          )}
        </div>

        {/* Step content */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="mb-5">
            <h3 className="text-base font-semibold text-slate-900">
              {STEPS.find((s) => s.id === currentStep)?.label}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {STEPS.find((s) => s.id === currentStep)?.description}
            </p>
          </div>
          {renderStep()}
        </div>
      </div>

      {/* ── Footer — navigation + save ── */}
      <div className="px-5 h-20 border-t border-slate-200 bg-white shrink-0 flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={goPrev}
          disabled={isFirstStep}
          size="sm"
        >
          ← Back
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={onSave}
            loading={isSaving}
            size="sm"
          >
            {isSaving ? "Saving..." : "Save"}
          </Button>

          {!isLastStep && (
            <Button onClick={goNext} size="sm">
              Next →
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
