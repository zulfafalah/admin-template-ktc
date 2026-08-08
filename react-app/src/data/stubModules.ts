import type { ReactNode } from 'react';

export interface StubKpi {
  label: string;
  value: string;
  hint: string;
  color: string;
}

export interface StubCol {
  label: string;
  align: 'left' | 'right' | 'center';
}

export interface StubRow {
  thumb: string;
  tag: string;
  name: string;
  meta: string;
  a: string;
  b: string;
  status: string;
  statusBg: string;
  statusColor: string;
}

export interface StubField {
  label: string;
  required?: boolean;
  type: 'text' | 'textarea' | 'select' | 'toggle' | 'money';
  value: string;
  placeholder?: string;
  hint?: string;
  prefix?: string;
  mono?: boolean;
}

export interface StubFormSection {
  title: string;
  hint: string;
  columns?: number;
  fields: StubField[];
}

export interface StubChecklistItem {
  label: string;
  hint: string;
  done: boolean;
}

export interface StubDetailHeadline {
  label: string;
  value: string;
  color: string;
}

export interface StubDetailRow {
  a: string;
  b: string;
  c: string;
  cColor: string;
  d?: string;
  dBg?: string;
  dColor?: string;
}

export interface StubTimelineItem {
  dot: string;
  halo: string;
  label: string;
  hint: string;
  time: string;
}

export interface StubSummaryItem {
  label: string;
  value: string;
  color: string;
}

export interface StubMetaItem {
  label: string;
  value: string;
}

export interface StubModule {
  id: string;
  icon: ReactNode;
  title: string;
  desc: string;
  kpis: StubKpi[];
  tableTitle: string;
  tableHint: string;
  cols: StubCol[];
  rows: StubRow[];
  create: {
    title: string;
    subtitle: string;
    sections: StubFormSection[];
    previewThumb: string;
    previewTag: string;
    previewTitle: string;
    previewCode: string;
    previewText: string;
    checklist: StubChecklistItem[];
    tip: string;
    saveLabel: string;
  };
  detail: {
    secondaryAction: string;
    primaryAction: string;
    thumb: string;
    tag: string;
    status: string;
    statusBg: string;
    statusColor: string;
    code: string;
    title: string;
    subtitle: string;
    headline: StubDetailHeadline[];
    section1Title: string;
    section1Hint: string;
    section1Cols: StubCol[];
    section1Rows: StubDetailRow[];
    section2Title: string;
    timeline: StubTimelineItem[];
    summary: StubSummaryItem[];
    actions: string[];
    meta: StubMetaItem[];
  };
}
