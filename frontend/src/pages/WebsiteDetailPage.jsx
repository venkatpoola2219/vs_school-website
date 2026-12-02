import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";
import Enquiry from "../sections/Enquiry";
import CmsContent from "../components/CmsContent";
import { innerPages, sectionLabels } from "./inner/innerContent";
import { PageHero, Blocks } from "./inner/InnerBlocks";

// Every built-in page now has its own design + content (see ./inner/innerContent.js).
// Pages created in the admin panel for other URLs still use the simple CMS layout.

// Used by the admin panel to seed the database with the default pages.
export const defaultPages = Object.entries(innerPages)
  .filter(([, page]) => !page.component)
  .map(([route, page]) => {
    const [section, slug] = route.split("/");
    const content = [
      page.intro || "",
      ...(page.blocks || []).filter((b) => b.title).map((b) => `\n${b.title}`)
    ].join("\n").trim();
    return { title: page.title, slug, section, content, is_published: 1 };
  });

// Rich-editor content is saved as HTML; the old placeholder text was plain text.
const isHtml = (text = "") => /<\/?[a-z][\s\S]*>/i.test(text);

function NotFound() {
  return (
    <section className="page-section">
      <div className="section-inner" style={{ paddingTop: 150 }}>
        <small className="section-eyebrow">PAGE NOT AVAILABLE</small>
        <h1>We couldn't find this page</h1>
        <p className="section-intro">This page may have been removed or is not currently published.</p>
        <Link className="primary-button" to="/">Back to home</Link>
      </div>
    </section>
  );
}

export default function WebsiteDetailPage() {
  const { section, slug } = useParams();
  const route = `${section}/${slug}`;
  const template = innerPages[route];
  const [dbPage, setDbPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true); setMissing(false); setDbPage(null);
    api.get(`/api/pages/${encodeURIComponent(slug)}`)
      .then(({ data }) => { if (active) setDbPage(data); })
      .catch(() => { if (active) setMissing(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [section, slug]);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [route]);

  // Built-in page: always shows its own design, even if the database is empty or offline.
  if (template) {
    if (template.component === "enquiry") return <Enquiry />;
    const sectionLabel = sectionLabels[section] || section;
    const custom = dbPage && isHtml(dbPage.content) ? dbPage.content : null;
    return (
      <>
        <PageHero page={template} sectionLabel={sectionLabel} />
        <Blocks blocks={template.blocks} />
        {custom && (
          <section className="ip-block ip-tone-muted">
            <div className="ip-wrap">
              <div className="ip-head"><small className="ip-eyebrow">LATEST UPDATE</small><h2>More from the school</h2></div>
              <CmsContent html={custom} style={{ maxWidth: 900 }} />
            </div>
          </section>
        )}
      </>
    );
  }

  // Page created in the admin panel for a custom URL.
  if (loading) {
    return <section className="page-section"><div className="section-inner" style={{ paddingTop: 150 }}><p>Loading page...</p></div></section>;
  }
  if (missing || !dbPage) return <NotFound />;
  return (
    <>
      <PageHero
        page={{ hero: "minimal", eyebrow: String(dbPage.section || "").toUpperCase(), title: dbPage.title, intro: "" }}
        sectionLabel={sectionLabels[dbPage.section] || dbPage.section}
      />
      <section className="ip-block">
        <div className="ip-wrap"><CmsContent html={dbPage.content} style={{ maxWidth: 900 }} /></div>
      </section>
    </>
  );
}
