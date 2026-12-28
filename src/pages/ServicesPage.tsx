import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { Notice } from '../components/Notice';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { services } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './ServicesPage.module.css';

export default function ServicesPage() {
  usePageMeta(
    'Our Services',
    'Academic project support, research and publication support, scientific documentation, educational resources and printing for students, researchers and institutions.',
  );

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete Academic & Research Support Under One Roof"
        lead="G³ SOLUTIONS provides a range of academic and research support services for students, researchers and educational institutions."
        image="services"
      />

      <Section>
        <nav aria-label="Services on this page" className={styles.jumpLinks}>
          {services.map(({ slug, title }, index) => (
            <Link key={slug} to={`#${slug}`} replace>
              <span className={styles.jumpIndex}>{String(index + 1).padStart(2, '0')}</span>
              {title}
            </Link>
          ))}
        </nav>

        <div className={styles.list}>
          {services.map(({ slug, title, summary, linkLabel, to, items }, index) => (
            <article key={slug} id={slug} className={styles.service}>
              <Reveal variant="slideLeft" className={styles.serviceCopy}>
                <span className={styles.serviceNum}>Service {String(index + 1).padStart(2, '0')}</span>
                <h2>{title}</h2>
                <p>{summary}</p>
                <Link to={to} className={styles.more}>
                  {linkLabel} <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </Reveal>
              <div className={styles.serviceCard}>
                <CheckList items={items} columns={2} />
              </div>
            </article>
          ))}
        </div>

        <Notice title="Genuine data only">
          Scientific data presentation and report formatting are based on authentic customer-supplied or properly
          generated experimental data. We do not manufacture research findings or issue unauthorized laboratory
          certificates.
        </Notice>
      </Section>

      <CtaBand />
    </>
  );
}
