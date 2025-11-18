// Fix: Add missing type definitions for User, InboxMessage, and AuthContent.
export interface User {
  email: string;
  password: string;
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  date: string;
  projectType: string;
  message: string;
  callback: boolean;
  fileName?: string;
}

export interface AuthContent {
  loginTitle: string;
  registerTitle: string;
  emailLabel: string;
  passwordLabel: string;
  loginButton: string;
  registerButton: string;
  switchToRegister: string;
  switchToLogin: string;
  logoutButton: string;
  welcomeMessage: string;
  errors: {
    invalidCredentials: string;
    alreadyExists: string;
  };
  success: {
    register: string;
  };
}

export interface NavLink {
  name: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  icon: string; // Changed from React.FC to string for JSON compatibility
}

export interface ContentType {
  name: string;
}

export interface HowItWorksStep {
  title: string;
  description: string;
}

export interface DemoVideo {
  title: string;
  videoUrl: string;
}

export interface EditableContent {
  logoText: string;
  navLinks: NavLink[];
  hero: {
    headline: string;
    subtext: string;
    cta1: string;
    cta2: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  contentTypes: {
    title: string;
    items: ContentType[];
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: HowItWorksStep[];
  };
  demos: {
    title: string;
    subtitle: string;
    videos: DemoVideo[];
  };
  about: {
    title: string;
    companyName: string;
    companyNumber: string;
    registeredOffice: string;
    address: string;
  };
  contact: {
    title: string;
    subtitle: string;
    whatsappNumber: string;
    form: {
      labels: {
        name: string;
        email: string;
        projectType: string;
        message: string;
        file: string;
        callback: string;
      };
      projectTypes: string[];
      fileUpload: {
        prompt: string;
        dragAndDrop: string;
        limits: string;
      };
      submitButton: string;
      successMessage: string;
    };
    whatsappButton: string;
  };
  footer: {
    copyright: string;
  };
  // Fix: Add the 'auth' property to align with the data structure in content.ts.
  auth: AuthContent;
}
