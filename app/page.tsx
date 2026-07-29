import { createClient } from '@/lib/supabase/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import VideoSection from '@/components/VideoSection';
import GallerySection from '@/components/GallerySection';
import PDFSection from '@/components/PDFSection';
import AboutSection from '@/components/AboutSection';
import LinksSection from '@/components/LinksSection';
import ContactForm from '@/components/ContactForm';

export const revalidate = 60;

export default async function HomePage() {
  const supabase = createClient();
  const [{ data: videos }, { data: images }, { data: pdfs }, { data: about }, { data: links }] = await Promise.all([
    supabase.from('videos').select('*').order('sort_order'),
    supabase.from('gallery_images').select('*').order('sort_order'),
    supabase.from('pdf_documents').select('*').order('sort_order'),
    supabase.from('about_content').select('*').eq('id', 1).single(),
    supabase.from('useful_links').select('*').order('sort_order'),
  ]);

  return (
    <>
      <Header />
      <Hero />
      <VideoSection videos={videos ?? []} />
      <GallerySection images={images ?? []} />
      <PDFSection docs={pdfs ?? []} />
      {about && <AboutSection about={about} />}
      <LinksSection links={links ?? []} />
      <ContactForm />
      <Footer />
    </>
  );
}
