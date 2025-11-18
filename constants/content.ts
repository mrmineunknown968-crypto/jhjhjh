import type { EditableContent } from '../types';
import { CheckCircleIcon, FilmIcon, UploadIcon, UsersIcon, VolumeUpIcon, SparklesIcon, GlobeAltIcon } from '../components/icons';

/*
 * =================================================================
 * DEFAULT CONTENT FOR THE WEBSITE
 * =================================================================
 * This file provides the initial content for the website.
 * If no content is found in localStorage, the application will use this.
 * The owner can edit this content via the Admin Panel.
 * =================================================================
 */

export const content: EditableContent = {
  logoText: "Urdu Dub",
  navLinks: [
    { name: "Services", href: "#services" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Demos", href: "#demos" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  hero: {
    headline: "Professional Urdu Dubbing Services for Turkish, Spanish, Arabic & Global Content.",
    subtext: "A UK Registered Company Delivering World-Class Audio Quality.",
    cta1: "Request a Quote",
    cta2: "Watch Demos",
  },
  services: {
    title: "Our Services",
    subtitle: "Comprehensive solutions for all your audio needs.",
    items: [
      // Fix: Changed icon values from component references to string literals.
      { title: "Translation (Any Language → Urdu)", icon: "GlobeAltIcon" },
      { title: "Studio Dubbing (Male/Female/Kids)", icon: "UsersIcon" },
      { title: "Sync Dubbing (Lip-sync & Time-sync)", icon: "FilmIcon" },
      { title: "Mixing & Mastering", icon: "VolumeUpIcon" },
      { title: "Full Audio Delivery (HQ WAV/MP3)", icon: "CheckCircleIcon" },
      { title: "Unlimited Characters", icon: "SparklesIcon" },
    ],
  },
  contentTypes: {
    title: "We Accept All Content Types",
    items: [
      { name: "Turkish Dramas" },
      { name: "Spanish Series" },
      { name: "Arabic Dramas" },
      { name: "Disney/Cartoons" },
      { name: "Hollywood/Netflix style videos" },
      { name: "Documentaries" },
      { name: "Government/Corporate projects" },
    ],
  },
  howItWorks: {
    title: "How It Works",
    subtitle: "A simple and transparent process.",
    steps: [
      { title: "Upload & Send", description: "Upload your video via WeTransfer and send us the original script." },
      { title: "We Get to Work", description: "Our team translates, dubs with professional Urdu voice actors, and mixes the audio." },
      { title: "Receive Final Audio", description: "You receive the final, perfectly synced audio files ready for use." },
      { title: "Optional Extras", description: "Send your BGM files for inclusion. We guarantee quick turnarounds and pro quality." },
    ],
  },
  demos: {
    title: "Our Demos",
    subtitle: "Hear the quality for yourself.",
    videos: [
      // Example videos. These can be managed from the Admin Panel.
      { title: "Web Series Dubbing Demo", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
      { title: "Advertisement Dubbing Demo", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
      { title: "Animation Dubbing Demo", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
      { title: "Short Film Dubbing", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
      { title: "Corporate Video Dubbing", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
      { title: "Documentary Dubbing", videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
    ],
  },
  about: {
    title: "About Us",
    companyName: "Urdu Dubbing by Sarz Recording Studio",
    companyNumber: "Company No. 14198314",
    registeredOffice: "Registered Office:",
    address: "71-75 Shelton Street, Covent Garden, London WC2H 9JQ, UK",
  },
  contact: {
    title: "Get in Touch",
    subtitle: "Ready to start your project? Let's talk.",
    whatsappNumber: "447123456789", // Example UK number
    form: {
      labels: {
        name: "Name",
        email: "Email",
        projectType: "Project Type",
        message: "Message",
        file: "Attach File (Optional)",
        callback: "Request a callback",
      },
      projectTypes: [
        "Select a type...",
        "Web Series Dubbing",
        "Advertise Dubbing",
        "Animation Dubbing",
      ],
      fileUpload: {
        prompt: "Upload a file",
        dragAndDrop: "or drag and drop",
        limits: "PNG, JPG, PDF up to 10MB",
      },
      submitButton: "Send Message",
      successMessage: "Thank you for your message! We will get back to you shortly.",
    },
    whatsappButton: "Chat on WhatsApp",
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Urdu Dubbing by Sarz Recording Studio. All rights reserved.`
  },
  auth: {
    loginTitle: "Login to your Account",
    registerTitle: "Create a New Account",
    emailLabel: "Email Address",
    passwordLabel: "Password",
    loginButton: "Login",
    registerButton: "Register",
    switchToRegister: "Don't have an account? Register",
    switchToLogin: "Already have an account? Login",
    logoutButton: "Logout",
    welcomeMessage: "Welcome",
    errors: {
      invalidCredentials: "Login failed. Please check your email and password.",
      alreadyExists: "An account with this email already exists. Please login.",
    },
    success: {
      register: "Registration successful! Please login to continue.",
    }
  }
};
