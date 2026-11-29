'use client';
import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { 
  QrCode, 
  Download, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Globe, 
  Wifi, 
  User, 
  FileText, 
  Mail, 
  Phone, 
  Building2, 
  Layers, 
  Zap, 
  Printer, 
  HelpCircle, 
  Lock,
  X,
  RefreshCw,
  Sliders,
  Calendar
} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../contexts/LanguageContext';
import { sendContactEmail } from '../services/emailService';
import { contactConfig } from '../config/contact';

type QrType = 'url' | 'vcard' | 'wifi' | 'text' | 'email';

export default function QrCodeGeneratorPage() {
  const { t } = useLanguage();
  const qr = t.qrCodeGeneratorPage;

  // QR Code State
  const [qrType, setQrType] = useState<QrType>('url');
  const [urlInput, setUrlInput] = useState('https://nordible.co');
  const [textInput, setTextInput] = useState('');
  
  // vCard State
  const [vCardName, setVCardName] = useState('');
  const [vCardOrg, setVCardOrg] = useState('');
  const [vCardPhone, setVCardPhone] = useState('');
  const [vCardEmail, setVCardEmail] = useState('');
  
  // WiFi State
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiEncryption, setWifiEncryption] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');

  // Email State
  const [emailTo, setEmailTo] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  // Style Settings
  const [fgColor, setFgColor] = useState('#0f172a');
  const bgColor = '#ffffff';
  const [errorLevel, setErrorLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');

  // QR Preview URLs
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrSvgString, setQrSvgString] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Lead Generation Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadUseCase, setLeadUseCase] = useState('Flyer & Printwerbung');
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  // Calculate raw QR payload based on selected type
  const getQrPayload = React.useCallback((): string => {
    switch (qrType) {
      case 'url':
        return urlInput.trim().startsWith('http://') || urlInput.trim().startsWith('https://') 
          ? urlInput.trim() 
          : `https://${urlInput.trim()}`;
      case 'vcard':
        return `BEGIN:VCARD\nVERSION:3.0\nFN:${vCardName}\nORG:${vCardOrg}\nTEL:${vCardPhone}\nEMAIL:${vCardEmail}\nEND:VCARD`;
      case 'wifi':
        return `WIFI:S:${wifiSsid};T:${wifiEncryption};P:${wifiPassword};;`;
      case 'email':
        return `mailto:${emailTo}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      case 'text':
      default:
        return textInput || 'https://nordible.co';
    }
  }, [qrType, urlInput, vCardName, vCardOrg, vCardPhone, vCardEmail, wifiSsid, wifiEncryption, wifiPassword, emailTo, emailSubject, emailBody, textInput]);

  // Generate QR Code data whenever payload or styles change
  useEffect(() => {
    const payload = getQrPayload();
    if (!payload.trim()) return;

    // Generate PNG Data URL
    QRCode.toDataURL(payload, {
      errorCorrectionLevel: errorLevel,
      color: {
        dark: fgColor,
        light: bgColor
      },
      width: 600,
      margin: 2
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error('Error generating QR PNG:', err));

    // Generate Scalable SVG
    QRCode.toString(payload, {
      type: 'svg',
      errorCorrectionLevel: errorLevel,
      color: {
        dark: fgColor,
        light: bgColor
      },
      margin: 2
    })
      .then((svg) => setQrSvgString(svg))
      .catch((err) => console.error('Error generating QR SVG:', err));
  }, [getQrPayload, fgColor, bgColor, errorLevel]);

  // Instant free PNG download
  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = `nordible-qr-code-${Date.now()}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  // Trigger SVG download
  const triggerSvgDownload = () => {
    if (!qrSvgString) return;
    const blob = new Blob([qrSvgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `nordible-vector-qr-${Date.now()}.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Handle lead form submission
  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim() || !leadName.trim()) {
      setSubmissionError(qr.nameEmailRequiredError);
      return;
    }

    setIsSubmittingLead(true);
    setSubmissionError('');

    const payload = getQrPayload();

    try {
      // 1. Send email notification via EmailJS
      await sendContactEmail({
        fullName: leadName,
        email: leadEmail,
        phone: leadPhone || 'Nicht angegeben',
        projectType: 'QR Code Generator Lead',
        budget: leadUseCase,
        description: `Lead über den QR-Code Generator generiert.\n\nEinsatzzweck: ${leadUseCase}\nUnternehmen: ${leadCompany || 'K.A.'}\nQR-Typ: ${qrType}\nQR-Inhalt: ${payload}`
      });

      // 2. Persist to localStorage for LeadDashboard
      try {
        const stored = localStorage.getItem('nordible_leads');
        const existingLeads = stored ? JSON.parse(stored) : [];
        const newLead = {
          id: Date.now().toString(),
          fullName: leadName,
          email: leadEmail,
          phone: leadPhone || '',
          projectType: 'QR-Code Lead',
          budget: leadUseCase,
          description: `QR-Code Typ: ${qrType} | Unternehmen: ${leadCompany || 'K.A.'} | Payload: ${payload}`,
          status: 'new' as const,
          submittedAt: new Date().toISOString()
        };
        localStorage.setItem('nordible_leads', JSON.stringify([newLead, ...existingLeads]));
      } catch (err) {
        console.warn('Could not persist lead to localStorage:', err);
      }

      setLeadSubmitted(true);
      // Automatically trigger the promised vector SVG download
      triggerSvgDownload();
    } catch (error) {
      console.error('Lead submission failed:', error);
      setSubmissionError(qr.genericError);
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const colorPresets = [
    { name: 'Navy', hex: '#0f172a' },
    { name: 'Nordible Blue', hex: '#1e40af' },
    { name: 'Emerald', hex: '#059669' },
    { name: 'Purple', hex: '#7c3aed' },
    { name: 'Crimson', hex: '#b91c1c' },
  ];

  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 selection:bg-blue-500 selection:text-white pb-20">
        {/* Hidden canvas for export */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Hero Section */}
        <section className="relative pt-12 pb-8 sm:pt-16 sm:pb-12 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] opacity-20 dark:opacity-10" />
          
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/40 text-nordible-blue dark:text-blue-400 text-xs font-bold font-heading mb-5 border border-blue-200 dark:border-blue-800/60 shadow-sm">
              <QrCode className="h-4 w-4" />
              <span>{qr.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-950 dark:text-white font-heading max-w-3xl mx-auto leading-tight">
              {qr.heroTitleBefore}{' '}
              <span className="text-nordible-blue dark:text-blue-400">{qr.heroTitleHighlight}</span>{' '}
              {qr.heroTitleAfter}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
              {qr.heroSubtitle}
            </p>

            {/* Psychological Trust Reversal Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xs">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{qr.pillStatic}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xs">
                <ShieldCheck className="h-4 w-4 text-blue-600 shrink-0" />
                <span>{qr.pillGdpr}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xs">
                <Printer className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>{qr.pillPrintReady}</span>
              </div>
            </div>
          </div>
        </section>

        {/* The Generator Tool - Science Backed Layout */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
          <div className="bg-white dark:bg-gray-800/90 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden backdrop-blur-sm">
            
            {/* Type Selection Navigation - Ergonomic Large Touch Targets */}
            <div className="border-b border-gray-200 dark:border-gray-700 bg-gray-50/70 dark:bg-gray-850 p-2 sm:p-3">
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                <button
                  type="button"
                  onClick={() => setQrType('url')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${
                    qrType === 'url'
                      ? 'bg-nordible-blue text-white shadow-md shadow-blue-500/20'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <Globe className="h-4 w-4" />
                  <span>{qr.tabUrl}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setQrType('vcard')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${
                    qrType === 'vcard'
                      ? 'bg-nordible-blue text-white shadow-md shadow-blue-500/20'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <User className="h-4 w-4" />
                  <span>{qr.tabVcard}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setQrType('wifi')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${
                    qrType === 'wifi'
                      ? 'bg-nordible-blue text-white shadow-md shadow-blue-500/20'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <Wifi className="h-4 w-4" />
                  <span>{qr.tabWifi}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setQrType('email')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${
                    qrType === 'email'
                      ? 'bg-nordible-blue text-white shadow-md shadow-blue-500/20'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  <span>{qr.tabEmail}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setQrType('text')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer min-h-[44px] ${
                    qrType === 'text'
                      ? 'bg-nordible-blue text-white shadow-md shadow-blue-500/20'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  <span>{qr.tabText}</span>
                </button>
              </div>
            </div>

            {/* Split Screen Workspace: Inputs & Customizer on Left, Sticky Live Preview on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
              
              {/* Left Column: Contextual Input Fields (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Sliders className="h-5 w-5 text-nordible-blue" />
                    <span>{qr.contentHeading}</span>
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {qr.contentSubtitle}
                  </p>
                </div>

                {/* URL Form */}
                {qrType === 'url' && (
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {qr.targetUrlLabel}
                    </label>
                    <div className="relative rounded-xl shadow-xs">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Globe className="h-5 w-5" />
                      </div>
                      <input
                        type="url"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="https://ihre-website.de/angebot"
                        className="block w-full pl-11 pr-4 py-3.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:text-white"
                      />
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">
                      {qr.urlTip}
                    </p>
                  </div>
                )}

                {/* vCard Form */}
                {qrType === 'vcard' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {qr.fullNameLabel}
                        </label>
                        <input
                          type="text"
                          value={vCardName}
                          onChange={(e) => setVCardName(e.target.value)}
                          placeholder="Max Mustermann"
                          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {qr.companyLabel}
                        </label>
                        <input
                          type="text"
                          value={vCardOrg}
                          onChange={(e) => setVCardOrg(e.target.value)}
                          placeholder="Muster GmbH"
                          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {qr.phoneLabel}
                        </label>
                        <input
                          type="tel"
                          value={vCardPhone}
                          onChange={(e) => setVCardPhone(e.target.value)}
                          placeholder="+49 170 1234567"
                          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {qr.emailAddressLabel}
                        </label>
                        <input
                          type="email"
                          value={vCardEmail}
                          onChange={(e) => setVCardEmail(e.target.value)}
                          placeholder="max@muster.de"
                          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* WiFi Form */}
                {qrType === 'wifi' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {qr.ssidLabel}
                      </label>
                      <input
                        type="text"
                        value={wifiSsid}
                        onChange={(e) => setWifiSsid(e.target.value)}
                        placeholder="MeinBuero_GastWLAN"
                        className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {qr.wifiPasswordLabel}
                        </label>
                        <input
                          type="password"
                          value={wifiPassword}
                          onChange={(e) => setWifiPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                          {qr.encryptionLabel}
                        </label>
                        <select
                          value={wifiEncryption}
                          onChange={(e) => setWifiEncryption(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                        >
                          <option value="WPA">WPA / WPA2 / WPA3 (Standard)</option>
                          <option value="WEP">WEP</option>
                          <option value="nopass">{qr.encryptionOpen}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Email Form */}
                {qrType === 'email' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {qr.recipientEmailLabel}
                      </label>
                      <input
                        type="email"
                        value={emailTo}
                        onChange={(e) => setEmailTo(e.target.value)}
                        placeholder="anfrage@ihre-firma.de"
                        className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {qr.subjectLabel}
                      </label>
                      <input
                        type="text"
                        value={emailSubject}
                        onChange={(e) => setEmailSubject(e.target.value)}
                        placeholder="Anfrage über Messe-Flyer"
                        className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {qr.bodyLabel}
                      </label>
                      <textarea
                        rows={2}
                        value={emailBody}
                        onChange={(e) => setEmailBody(e.target.value)}
                        placeholder="Hallo, ich interessiere mich für Ihr Angebot..."
                        className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                  </div>
                )}

                {/* Text Form */}
                {qrType === 'text' && (
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {qr.plainTextLabel}
                    </label>
                    <textarea
                      rows={4}
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      placeholder={qr.plainTextPlaceholder}
                      className="block w-full p-3.5 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>
                )}

                {/* Customizer: Colors & Precision */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
                  <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-nordible-blue" />
                    <span>{qr.customizeHeading}</span>
                  </h4>

                  {/* Color presets */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                      {qr.fgColorLabel}
                    </label>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      {colorPresets.map((preset) => (
                        <button
                          key={preset.hex}
                          type="button"
                          onClick={() => setFgColor(preset.hex)}
                          className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                            fgColor === preset.hex ? 'scale-110 border-blue-500 ring-2 ring-blue-400/40' : 'border-transparent hover:scale-105'
                          }`}
                          style={{ backgroundColor: preset.hex }}
                          title={preset.name}
                        />
                      ))}
                      <div className="flex items-center gap-1.5 ml-2">
                        <input
                          type="color"
                          value={fgColor}
                          onChange={(e) => setFgColor(e.target.value)}
                          className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0 p-0"
                          title={qr.pickCustomColorTitle}
                        />
                        <span className="text-xs font-mono text-gray-500 uppercase">{fgColor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Error Correction Selection */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                      {qr.errorCorrectionLabel}
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { id: 'L', label: '7% (L)', desc: qr.eclLow },
                        { id: 'M', label: '15% (M)', desc: qr.eclMedium },
                        { id: 'Q', label: '25% (Q)', desc: qr.eclQuartile },
                        { id: 'H', label: '30% (H)', desc: qr.eclHigh },
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setErrorLevel(lvl.id as 'L' | 'M' | 'Q' | 'H')}
                          className={`p-2 rounded-xl text-center border text-xs font-medium transition-all cursor-pointer ${
                            errorLevel === lvl.id
                              ? 'bg-blue-50 dark:bg-blue-900/40 border-blue-500 text-nordible-blue dark:text-blue-400 font-bold'
                              : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'
                          }`}
                        >
                          <div>{lvl.label}</div>
                          <div className="text-[10px] text-gray-400">{lvl.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Live Sticky Preview & Conversion Actions (5 cols) */}
              <div className="lg:col-span-5 flex flex-col items-center justify-between bg-gray-50 dark:bg-gray-900/60 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
                
                <div className="w-full text-center space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{qr.livePreviewActive}</span>
                  </div>

                  {/* QR Image Box */}
                  <div className="p-5 bg-white rounded-2xl shadow-md border border-gray-200/80 mx-auto max-w-[280px] sm:max-w-[300px] aspect-square flex items-center justify-center transition-all hover:scale-[1.02]">
                    {qrDataUrl ? (
                      <img
                        src={qrDataUrl}
                        alt="Generated QR Code"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-gray-400 text-sm">
                        <RefreshCw className="h-8 w-8 animate-spin mb-2 text-nordible-blue" />
                        <span>Generiere...</span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    {qr.scanTestHint}
                  </p>
                </div>

                {/* Conversion Buttons - Fitts's Law Optimized */}
                <div className="w-full space-y-3 pt-6">
                  
                  {/* Lead Magnet Primary CTA: High-Res SVG Vector Download */}
                  <button
                    type="button"
                    onClick={() => {
                      setLeadSubmitted(false);
                      setIsModalOpen(true);
                    }}
                    className="w-full py-4 px-5 rounded-xl font-extrabold text-sm sm:text-base bg-nordible-blue hover:bg-blue-600 active:scale-[0.99] text-white shadow-xl shadow-blue-500/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
                  >
                    <Download className="h-5 w-5 text-blue-200 group-hover:translate-y-0.5 transition-transform" />
                    <span>{qr.downloadSvgBtn}</span>
                    <Sparkles className="h-4 w-4 text-amber-300" />
                  </button>

                  {/* Instant Frictionless Secondary CTA: Free Standard PNG */}
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    className="w-full py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="h-4 w-4 text-gray-500" />
                    <span>{qr.downloadPngBtn}</span>
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400 text-center pt-1">
                    <Lock className="h-3 w-3 text-emerald-500 shrink-0" />
                    <span>{qr.freeNoAccountNote}</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Comparison Section: Why Nordible vs. Subscription Trap Generators */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white font-heading">
              {qr.whyTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {qr.whySubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* The Competition Trap */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-50/60 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 space-y-4">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold font-heading text-lg">
                <X className="h-5 w-5" />
                <span>{qr.typicalHeading}</span>
              </div>
              <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{qr.typicalPoints[0]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{qr.typicalPoints[1]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{qr.typicalPoints[2]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{qr.typicalPoints[3]}</span>
                </li>
              </ul>
            </div>

            {/* Nordible Advantage */}
            <div className="p-6 sm:p-8 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border-2 border-nordible-blue/40 space-y-4 shadow-lg">
              <div className="flex items-center gap-2 text-nordible-blue dark:text-blue-400 font-bold font-heading text-lg">
                <CheckCircle2 className="h-5 w-5" />
                <span>{qr.nordibleHeading}</span>
              </div>
              <ul className="space-y-3 text-sm text-gray-800 dark:text-gray-200 font-medium">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{qr.nordiblePoints[0]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{qr.nordiblePoints[1]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{qr.nordiblePoints[2]}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{qr.nordiblePoints[3]}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Enterprise Upgrade Teaser / Lead Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
          <div className="rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-950 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/30 text-blue-200 text-xs font-bold font-heading mb-4">
                <Zap className="h-4 w-4" />
                <span>{qr.upsellBadge}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-heading">
                {qr.upsellTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
                {qr.upsellDesc}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href={contactConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nordible-blue hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/30 transition-all cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{qr.upsellCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setLeadUseCase('Dynamische QR-Codes & Analytics');
                    setLeadSubmitted(false);
                    setIsModalOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all cursor-pointer"
                >
                  <span>{qr.upsellDeckBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white font-heading">
              {qr.faqHeading}
            </h2>
          </div>

          <div className="space-y-4">
            {qr.faqs.map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xs">
                <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
                  <HelpCircle className="h-4 w-4 text-nordible-blue shrink-0" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* High-Converting Lead Capture Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fadeIn">
          <div 
            className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {!leadSubmitted ? (
              <div>
                <div className="flex items-center gap-2 text-nordible-blue dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <Printer className="h-4 w-4" />
                  <span>{qr.modalBadge}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white font-heading">
                  {qr.modalTitle}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  {qr.modalDesc}
                </p>

                {submissionError && (
                  <div className="mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs">
                    {submissionError}
                  </div>
                )}

                <form onSubmit={handleLeadSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {qr.modalNameLabel}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <User className="h-4 w-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="z. B. Thomas Weber"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {qr.modalEmailLabel}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Mail className="h-4 w-4" />
                      </div>
                      <input
                        type="email"
                        required
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        placeholder="thomas@firma.de"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {qr.modalPhoneLabel}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                          <Phone className="h-4 w-4" />
                        </div>
                        <input
                          type="tel"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="+49 ..."
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        {qr.modalCompanyLabel}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                          <Building2 className="h-4 w-4" />
                        </div>
                        <input
                          type="text"
                          value={leadCompany}
                          onChange={(e) => setLeadCompany(e.target.value)}
                          placeholder="Firma GmbH"
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {qr.modalUseCaseLabel}
                    </label>
                    <select
                      value={leadUseCase}
                      onChange={(e) => setLeadUseCase(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                    >
                      {qr.useCaseOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmittingLead}
                      className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-nordible-blue hover:bg-blue-600 active:scale-[0.99] text-white shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmittingLead ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span>{qr.submittingBtn}</span>
                        </>
                      ) : (
                        <>
                          <Download className="h-4 w-4" />
                          <span>{qr.submitSvgBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-gray-500 dark:text-gray-400 text-center flex items-center justify-center gap-1.5 pt-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>{qr.modalPrivacyNote}</span>
                  </p>
                </form>
              </div>
            ) : (
              /* Success State */
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-white font-heading">
                  {qr.successTitle}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 max-w-sm mx-auto">
                  {qr.successDesc}
                </p>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                  <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    {qr.successUpsellPrompt}
                  </p>
                  <a
                    href={contactConfig.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-nordible-blue hover:bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>{qr.successStrategyCta}</span>
                  </a>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
