import type { ReactNode } from 'react';
export function Card({children,className=''}:{children:ReactNode;className?:string}){return <section className={`card ${className}`}>{children}</section>}
export function SectionTitle({title,subtitle,action}:{title:string;subtitle?:string;action?:ReactNode}){return <div className="section-title"><div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div>{action}</div>}
export function Badge({children,tone='green'}:{children:ReactNode;tone?:'green'|'blue'|'amber'|'red'|'gray'}){return <span className={`badge ${tone}`}>{children}</span>}
export function StatCard({label,value,change,icon,accent}:{label:string;value:string;change:string;icon:ReactNode;accent:string}){return <Card className="stat-card"><div className="stat-top"><span>{label}</span><div className={`stat-icon ${accent}`}>{icon}</div></div><div className="stat-value">{value}</div><div className="stat-foot"><Badge>{change}</Badge><span>vs. last month</span></div></Card>}
