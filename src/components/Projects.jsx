import { motion } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  ListTodo,
  Lock,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

function JobPortalMockup() {
  return (
    <div className="space-y-3 font-mono text-[10px]">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2">
        <div className="flex items-center gap-2 text-blue-300">
          <Briefcase className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">CareerHub</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-blue-300">Candidate</span>
          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-slate-400">Recruiter</span>
          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">
            <Lock className="h-2.5 w-2.5" /> JWT
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Active Jobs', value: '128', color: 'text-blue-300' },
          { label: 'Applications', value: '1.4k', color: 'text-violet-300' },
          { label: 'Microservices', value: '4 Up', color: 'text-emerald-300' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2 text-center"
          >
            <p className={`text-sm font-bold ${stat.color}`}>{stat.value}</p>
            <p className="mt-0.5 text-[9px] text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        {[
          { role: 'Java Backend Engineer', meta: 'Spring Boot · Remote', badge: 'Applied' },
          { role: 'Full Stack Developer', meta: 'React + MySQL · Pune', badge: 'Shortlisted' },
          { role: 'REST API Specialist', meta: 'Microservices · Hybrid', badge: 'New' },
        ].map((job) => (
          <div
            key={job.role}
            className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#070a12]/80 px-3 py-2"
          >
            <div>
              <p className="font-sans text-[11px] font-semibold text-slate-100">{job.role}</p>
              <p className="text-[9px] text-slate-500">{job.meta}</p>
            </div>
            <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 text-[9px] text-blue-300">
              {job.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TaskManagerMockup() {
  return (
    <div className="space-y-3 font-mono text-[10px]">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2">
        <div className="flex items-center gap-2 text-violet-300">
          <ListTodo className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">TaskFlow</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#070a12] px-2 py-1 text-[9px] text-slate-400">
          <Search className="h-2.5 w-2.5 text-slate-500" />
          Filter tasks...
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-[9px]">
        <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 text-violet-200">All (6)</span>
        <span className="rounded-full bg-white/[0.05] px-2.5 py-0.5 text-slate-400">Pending (2)</span>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-300">Done (4)</span>
      </div>

      <div className="space-y-1.5">
        {[
          { text: 'Build Flask SQLAlchemy models', status: 'Completed', done: true },
          { text: 'Add CRUD routes & validation', status: 'Completed', done: true },
          { text: 'Implement search & status filter', status: 'Pending', done: false },
          { text: 'Polish Bootstrap responsive UI', status: 'Completed', done: true },
        ].map((task) => (
          <div
            key={task.text}
            className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#070a12]/80 px-3 py-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`h-3 w-3 shrink-0 rounded-full border ${
                  task.done
                    ? 'border-emerald-400 bg-emerald-400/25'
                    : 'border-amber-400/60 bg-amber-400/10'
                }`}
              />
              <span
                className={`truncate font-sans text-[11px] ${
                  task.done ? 'text-slate-400 line-through' : 'text-slate-100'
                }`}
              >
                {task.text}
              </span>
            </div>
            <span
              className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] ${
                task.done
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'bg-amber-500/15 text-amber-300'
              }`}
            >
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmployeeManagerMockup() {
  return (
    <div className="space-y-3 font-mono text-[10px]">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2">
        <div className="flex items-center gap-2 text-cyan-300">
          <Users className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">StaffSync Directory</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded bg-cyan-500/15 px-2 py-0.5 text-[9px] text-cyan-300">
          <ShieldCheck className="h-2.5 w-2.5" /> REST API
        </span>
      </div>

      <div className="overflow-hidden rounded-lg border border-white/[0.07] bg-[#070a12]/80">
        <div className="grid grid-cols-12 border-b border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-[9px] text-slate-400 uppercase">
          <span className="col-span-5">Employee</span>
          <span className="col-span-4">Department</span>
          <span className="col-span-3 text-right">Action</span>
        </div>
        {[
          { name: 'Aarav Kulkarni', dept: 'Backend', badge: 'Edit' },
          { name: 'Neha Deshmukh', dept: 'Frontend', badge: 'Edit' },
          { name: 'Rohan Patil', dept: 'QA / DevOps', badge: 'Edit' },
        ].map((emp) => (
          <div
            key={emp.name}
            className="grid grid-cols-12 items-center border-b border-white/[0.05] px-3 py-2 last:border-b-0"
          >
            <span className="col-span-5 truncate font-sans text-[11px] font-medium text-slate-100">
              {emp.name}
            </span>
            <span className="col-span-4 text-[9px] text-cyan-300">{emp.dept}</span>
            <span className="col-span-3 text-right">
              <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[9px] text-slate-300">
                {emp.badge}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[9px] text-slate-500">
        <span>GET /api/employees · 200 OK</span>
        <span className="text-emerald-400">MySQL Connected</span>
      </div>
    </div>
  );
}

const MOCKUP_BY_ID = {
  'job-portal': { component: JobPortalMockup, path: 'careerhub.spring-boot.app' },
  'task-manager': { component: TaskManagerMockup, path: 'taskflow.flask.app' },
  'employee-manager': { component: EmployeeManagerMockup, path: 'staffsync.react-spring.app' },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Full-stack and backend applications engineered with clean APIs, relational databases, and structured architecture."
        />

        <div className="space-y-8">
          {PROJECTS.map((project, index) => {
            const mockup = MOCKUP_BY_ID[project.id];
            const MockupComponent = mockup?.component;
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel group relative overflow-hidden rounded-3xl p-5 transition-all duration-300 hover:border-blue-400/30 hover:shadow-2xl hover:shadow-blue-500/10 sm:p-7 lg:p-8"
              >
                {/* Ambient gradient wash */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-45 transition-opacity duration-500 group-hover:opacity-80`}
                />

                <div className="relative z-10 grid items-center gap-7 lg:grid-cols-12 lg:gap-9">
                  {/* Visual UI Mockup Panel */}
                  <div
                    className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090d16]/95 shadow-2xl transition-transform duration-500 group-hover:scale-[1.015]">
                      {/* Browser Frame Top Bar */}
                      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="truncate rounded-md bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                          {mockup?.path || 'project.preview'}
                        </span>
                        <span className="font-mono text-[10px] text-slate-600">0{index + 1}</span>
                      </div>

                      <div className="p-4 sm:p-5">
                        {MockupComponent && <MockupComponent />}
                      </div>
                    </div>
                  </div>

                  {/* Project Narrative & Metadata */}
                  <div
                    className={`flex flex-col lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                        <FolderGit2 className="h-3.5 w-3.5" />
                        {project.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        Project 0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-blue-300 sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-400">{project.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Badges */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-blue-400/35 hover:text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:border-blue-400/45 hover:bg-blue-500/15"
                      >
                        <Github className="h-4 w-4 text-slate-300" />
                        View on GitHub
                        {project.isPlaceholderUrl && (
                          <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-normal text-slate-400">
                            Placeholder
                          </span>
                        )}
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
