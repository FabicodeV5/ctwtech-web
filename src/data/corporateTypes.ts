export interface CompanyPillar {
  title: string;
  description: string;
}

export interface CorporateSectionContent {
  companyHeading: string;
  companyLead: string;
  companyStory: string;
  companyStats: Array<{ value: string; label: string }>;
  pillars: CompanyPillar[];
  contactHeading: string;
  contactSubheading: string;
  hqTitle: string;
  hqAddress: string;
  phonesLabel: string;
  phones: string[];
  emailLabel: string;
  email: string;
  hoursLabel: string;
  hoursValue: string;
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailInputLabel: string;
  emailPlaceholder: string;
  phoneInputLabel: string;
  phonePlaceholder: string;
  solutionSelectLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitQuoteCta: string;
  quoteSuccessTitle: string;
  quoteSuccessBody: string;
  speakUpHeading: string;
  speakUpSubheading: string;
  speakUpGuarantee: string;
  categoryLabel: string;
  categories: string[];
  reportDetailsLabel: string;
  reportPlaceholder: string;
  anonymousLabel: string;
  reporterContactLabel: string;
  reporterContactPlaceholder: string;
  submitReportCta: string;
  reportSuccessTitle: string;
  reportReferenceLabel: string;
  footerTagline: string;
  footerSolutionsTitle: string;
  footerCompanyTitle: string;
  footerHeadquartersTitle: string;
  footerRights: string;
}
