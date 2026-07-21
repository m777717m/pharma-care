import Image from 'next/image';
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

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-100 via-primary-50 to-slate-50">
        {/* زخارف خلفية ناعمة */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-primary-300/30 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col items-center text-center">
          <Image
            src="/logo.png"
            alt="تجمع الجوف الصحي"
            width={220}
            height={198}
            className="h-28 md:h-36 w-auto mb-8 drop-shadow-sm"
            priority
          />
          <span className="section-badge">قسم الرعاية الصيدلانية — تجمع الجوف الصحي</span>
          <h1 className="text-3xl md:text-5xl font-black text-primary-950 mb-5 leading-tight">
            الرعاية الصيدلانية
          </h1>
          <p className="max-w-2xl text-primary-700 text-lg md:text-xl leading-relaxed">
            محتوى تعليمي وتثقيفي موثوق حول الاستخدام الأمثل والآمن للأدوية،
            وخدمات صيدلانية متكاملة تخدم الممارسين الصحيين والمجتمع.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <a href="#videos" className="btn-primary">استعرض المحتوى التعليمي</a>
            <a href="#contact" className="btn-outline bg-white/60">تواصل معنا</a>
          </div>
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
