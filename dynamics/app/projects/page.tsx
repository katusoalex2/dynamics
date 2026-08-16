import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTABand from '../components/CTABand';
import ScrollReveal from '../components/ScrollReveal';
import ProjectsClient from './ProjectsClient';
import dbConnect from '../../lib/db';
import Project from '../../lib/models/Project';

export const metadata: Metadata = {
  title: 'Luna Dynamics | Project Showcase',
  description: 'Explore our track record of successfully delivered projects across Africa.',
};

export const revalidate = 60;

export default async function ProjectsPage() {
  let projects: any[] = [];
  try {
    await dbConnect();
    const projectsData = await Project.find({ isActive: true }).sort({ order: 1, createdAt: -1 }).lean();
    
    projects = projectsData.map(p => ({
      ...p,
      _id: p._id.toString(),
    }));
  } catch (error) {
    console.error("Failed to load projects:", error);
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-32 pb-0">
        <section className="container-custom mb-16">
          <ScrollReveal type="up" className="max-w-3xl">

            <h1 className="text-h1 mb-6">Proven <span className="text-gradient-blue">Impact</span></h1>
            <p className="text-xl text-[var(--color-brand-text-muted)] leading-relaxed">
              Explore our track record of successfully delivered projects across Africa. 
              From remote medical deliveries to industrial microgrids, see how our technology solves real-world challenges.
            </p>
          </ScrollReveal>
        </section>

        <section className="container-custom pb-24">
          <ProjectsClient projects={JSON.parse(JSON.stringify(projects))} />
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
