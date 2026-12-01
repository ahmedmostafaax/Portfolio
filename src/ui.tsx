import React from 'react';

export function FileCard({ children }: { children: React.ReactNode }) {
    return <main className="ui-page">{children}</main>;
}
export function Group({ label, heading, children }: { label: string; heading: string; children: React.ReactNode }) {
    return <section className="ui-group"><p className="ui-label">{label}</p><h2 className="ui-heading">{heading}</h2>{children}</section>;
}
export function Paragraph({ children }: { children: React.ReactNode }) {
    return <p className="ui-p">{children}</p>;
}
export function Rows({ children }: { children: React.ReactNode }) {
    return <div className="ui-rows">{children}</div>;
}
export function Row({ name, detail }: { name: string; detail: string }) {
    return <div className="ui-row"><span className="ui-row-name">{name}</span><span className="ui-row-detail">{detail}</span></div>;
}
export function Closing({ children }: { children: React.ReactNode }) {
    return <footer className="ui-closing">{children}</footer>;
}
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
    const external = href.startsWith('http');
    return <a className="ui-link" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>;
}
export function ButtonLink({ href, variant, children }: { href: string; variant: 'primary' | 'secondary'; children: React.ReactNode }) {
    const external = href.startsWith('http');
    return <a className={'ui-btn ui-btn-' + variant} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>;
}
