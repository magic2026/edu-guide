export interface Section {
  title: string;
  content: string;
  comparison?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Topic {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  sections: Section[];
  keyTakeaways: string[];
  references: { title: string; url: string }[];
}
