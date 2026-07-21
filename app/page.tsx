import { createClient } from '@/lib/supabase/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VideoSection from '@/components/VideoSection';
import GallerySection from '@/components/GallerySection';
import PDFSection from '@/components/PDFSection';
import AboutSection from '@/components/AboutSection';
import LinksSection from '@/components/LinksSection';
import ContactForm from '@/components/ContactForm';

export const revalidate = 60; // إعادة توليد الصفحة كل دقيقة (ISR)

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

      <section className="bg-gradient-to-b from-primary-100 to-primary-50 py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-black text-primary-900 mb-4">
            الرعاية الصيدلانية
          </h1>
          <p className="text-primary-700 text-lg">
            محتوى تعليمي وتثقيفي موثوق حول استخدام الأدوية بأمان، وخدمات الرعاية الصيدلانية المقدمة لمرضانا ومجتمعنا.
          </p>
        </div>
      </section>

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
