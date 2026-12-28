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
        title="Complete Academic & Research Support Under One Roof"
        lead="G³ SOLUTIONS provides a range of academic and research support services for students, researchers and educational institutions."
        image="services"
      />

      <Section>
        <nav aria-label="Services on this page" className={styles.jumpLinks}>
          {services.map(({ slug, title }) => (
            <Link key={slug} to={`#${slug}`} replace>
              {title}
            </Link>
          ))}
        </nav>

        {services.map(({ slug, title, summary, linkLabel, to, items }) => (
          <article key={slug} id={slug} className={styles.service}>
            <Reveal>
              <h2>{title}</h2>
              <p>{summary}</p>
              <Link to={to} className={styles.more}>
                {linkLabel} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal index={1}>
              <CheckList items={items} columns={2} />
            </Reveal>
          </article>
        ))}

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
