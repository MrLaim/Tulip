import React from 'react';
export function PageIntro({title,description,actions}){return <div className="page-intro"><div><h1>{title}</h1>{description&&<p className="muted">{description}</p>}</div>{actions&&<div className="intro-actions">{actions}</div>}</div>}
export function Card({children,className=''}){return <section className={`panel ${className}`}>{children}</section>}
export function Empty({children='Пока нет данных'}){return <div className="empty-state">{children}</div>}
export function ErrorText({children}){return children?<div className="form-error">{children}</div>:null}
export function Field({label,children}){return <label className="field"><span>{label}</span>{children}</label>}
export function Modal({title,onClose,children}){return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="modal"><div className="modal-head"><h3>{title}</h3><button className="icon-button" onClick={onClose}>×</button></div>{children}</div></div>}
export function Stat({label,value,detail,icon:Icon}){return <div className="stat-card"><div className="stat-top"><span>{label}</span>{Icon&&<Icon size={18}/>}</div><strong>{value}</strong>{detail&&<small>{detail}</small>}</div>}
export function Loading(){return <div className="loading-inline">Обновляем данные…</div>}
