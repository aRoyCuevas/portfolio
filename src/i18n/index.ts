// Textos por idioma; rutas y anclas son iguales en los dos idiomas
import en from './en';
import es from './es';

export type Lang = 'en' | 'es';
export type Dict = typeof es;
export const dicts: Record<Lang, Dict> = { en, es };

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (lang: Lang, path = '') => `${base}${lang === 'es' ? 'es/' : ''}${path}`;
export const cvHref = (lang: Lang) => `${base}assets/docs/${lang === 'es' ? 'Alan-Cuevas-CV.pdf' : 'Alan-Cuevas-CV-en.pdf'}`;
export const asset = (path: string) => `${base}${path.replace(/^\//, '')}`;
export const email = 'alaancuevas2016@gmail.com';
