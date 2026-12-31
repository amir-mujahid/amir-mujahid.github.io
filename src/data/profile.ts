import { Profile } from '@/types';
import { ctf } from '@/data/facts';

export const profileData: Profile = {
  name: 'Amir Mujahid',
  fullName: 'Muhammad Amir Mujahid Nasrullah bin Imam Sunaryo',
  role: 'Data Engineering Student @ UTM · Full-Stack, Mobile & IoT Developer',
  location: 'Kuala Lumpur, Malaysia',
  tagline:
    'Data Engineering undergraduate at Universiti Teknologi Malaysia building web platforms, analytical data pipelines, cloud systems, native Android apps and IoT software.',
  courseCode: 'SCST1133',
  courseName: 'Data Engineering Ecosystem',
  faculty: 'Faculty of Computing',
  university: 'Universiti Teknologi Malaysia (UTM)',
  programme: 'Bachelor in Computer Science (Data Engineering) with Honours',
  semester: 'Semester 1',
  session: '2026/2027',
  bio: 'Data Engineering undergraduate at Universiti Teknologi Malaysia building full-stack web platforms, large-scale data pipelines, cloud systems, native Android apps, embedded IoT software and security tooling.',
  aboutParagraphs: [
    'I study Data Engineering at Universiti Teknologi Malaysia (UTM). My interest in computing began in cybersecurity on TryHackMe and Hack The Box, learning how systems behave under the hood before moving into software development.',
    'Since then, I have built full-stack web applications, native Android software, IoT telemetry systems, cloud architectures and analytical data pipelines—and competed in national and international STEM, robotics and innovation competitions.',
    'In my degree, I am focusing on relational and columnar storage, data processing pipelines, cloud infrastructure and software architecture through hands-on engineering work.',
  ],
  avatarUrl: '/images/profile-photo.webp',
  facultyLogoUrl: '/images/logo-FC-website-header.webp',
  githubUrl: 'https://github.com/amir-mujahid',
  portfolioUrl: 'https://amir-mujahid.github.io/',
  linkedinUrl: 'https://www.linkedin.com/in/amirmuja',
  experiences: [
    {
      role: 'Full-Stack Software Engineer',
      organization: 'Weir',
      period: 'Jun 2026 – Present',
      startMonth: 6,
      endMonth: 12,
      highlights: [
        'Built an internal enterprise web platform supporting engineering workflows and consistent technical recommendations.',
        'Designed a Microsoft Azure production architecture using Microsoft Entra ID authentication, backend-enforced RBAC with separation of duties, Azure Key Vault and append-only database audit logging.',
      ],
    },
    {
      role: 'Full-Stack Software Engineer',
      organization: 'Kolej Matrikulasi Johor (KMJ)',
      subtitle: 'CM Study Guide — Native Android Learning Platform',
      period: 'Jan 2026 – Oct 2026',
      startMonth: 1,
      endMonth: 10,
      highlights: [
        'Built a native Kotlin and Jetpack Compose Android app with a 6-step diagnostic engine that classifies conceptual, formula, stoichiometry, calculation, sign and unit errors.',
        'Built a runtime problem generator producing randomized thermochemistry scenarios with precomputed stoichiometry and weighted per-skill mastery tracking.',
      ],
    },
  ],
  education: [
    {
      institution: 'Universiti Teknologi Malaysia (UTM)',
      qualification: 'Bachelor of Computer Science, Faculty of Computing',
      period: '2026 – Present',
      highlight: 'Data Engineering',
    },
    {
      institution: 'Kolej Matrikulasi Johor (KMJ)',
      qualification: 'Matriculation Programme (Computer Science)',
      period: '2025 – 2026',
      highlight: '4.00 CGPA',
    },
    {
      institution: 'SMK Sungai Pusu',
      qualification: 'Sijil Pelajaran Malaysia (SPM), Computer Science',
      period: '2020 – 2024',
      highlight: '4A+, 5A',
      notes: 'Head of Students and Head of Prefects',
    },
  ],
  awards: [
    {
      result: '1st',
      event: 'CyberX CTF 2026',
      detail: `${ctf.points} points across ${ctf.challenges} OSINT challenges`,
      date: 'Dec 2026',
    },
    {
      result: 'Gold',
      event: 'International Creative Innovation Idea Competition (ICIIC) 2026',
      detail: 'ItemCloud',
      date: 'Jan 2026',
    },
    {
      result: 'Silver',
      event: 'Karnival Inovasi @ UMT 2025',
      detail: 'ItemCloud',
      date: 'Nov 2025',
    },
    {
      result: 'Gold',
      event: 'MASCar ’25',
      detail: 'GrowBot, plus Best Sensor Invention Award',
      date: 'Sep 2025',
    },
    {
      result: '1st',
      event: 'PETRONAS Chemicals Group Berhad Pertandingan Be Green, national',
      detail: 'RM5,000 prize',
      date: 'Oct 2024',
    },
  ],
  certifications: [
    {
      name: 'CompTIA PenTest+ Specialization',
      issuer: 'Total Seminars · Coursera',
      issuedDate: 'Oct 2026',
      credentialId: '6GUQ0QQC8H5Q',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/6GUQ0QQC8H5Q',
    },
  ],
  skillGroups: [
    {
      label: 'Data engineering',
      skills: [
        { name: 'Python', usedIn: ['payment-pipeline-analytics', 'enterprise-cloud-systems'] },
        { name: 'SQL', usedIn: ['jomkerja', 'payment-pipeline-analytics', 'enterprise-cloud-systems'] },
        { name: 'PostgreSQL', usedIn: ['jomkerja', 'enterprise-cloud-systems'] },
        { name: 'DuckDB', usedIn: ['payment-pipeline-analytics'] },
        { name: 'Pandas & Polars', usedIn: ['payment-pipeline-analytics'] },
        { name: 'ETL & data modeling', usedIn: ['payment-pipeline-analytics'] },
        { name: 'scikit-learn', usedIn: ['payment-pipeline-analytics'] },
      ],
    },
    {
      label: 'Cloud, web & mobile',
      skills: [
        { name: 'TypeScript', usedIn: ['jomkerja', 'enterprise-cloud-systems'] },
        { name: 'Next.js & React', usedIn: ['jomkerja', 'enterprise-cloud-systems'] },
        { name: 'Microsoft Azure', usedIn: ['enterprise-cloud-systems'] },
        { name: 'Power Platform', usedIn: ['enterprise-cloud-systems'] },
        { name: 'Supabase & Firebase', usedIn: ['jomkerja', 'cm-study-guide', 'growbot'] },
        { name: 'Kotlin & Jetpack Compose', usedIn: ['cm-study-guide', 'growbot'] },
      ],
    },
    {
      label: 'Security',
      skills: [{ name: 'OSINT & forensics', usedIn: ['cyberx-ctf-osint'] }],
    },
  ],
  skillsNote:
    'Other security skills: web exploitation, reverse engineering, binary exploitation and cryptography. This site deploys with GitHub Actions.',
};
