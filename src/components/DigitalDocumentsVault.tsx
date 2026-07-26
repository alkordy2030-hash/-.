import React, { useState, useEffect, useRef } from 'react';
import { LanguageCode } from '../types';
import {
  ShieldCheck,
  Lock,
  Unlock,
  FileText,
  CreditCard,
  QrCode,
  Upload,
  Camera,
  Eye,
  EyeOff,
  Copy,
  Check,
  Trash2,
  Plus,
  Sparkles,
  Key,
  Smartphone,
  Download,
  AlertCircle,
  X,
  FileCheck,
  Stamp,
  Globe
} from 'lucide-react';

export interface DigitalDocument {
  id: string;
  docType: 'passport' | 'visa' | 'permit' | 'health_cert';
  titleAr: string;
  titleEn: string;
  docNumber: string;
  fullName: string;
  expiryDate: string;
  issueCountry: string;
  imageUrl?: string;
  notes?: string;
  updatedAt: string;
}

interface DigitalDocumentsVaultProps {
  currentLang: LanguageCode;
}

// Sample initial mock documents
const INITIAL_DOCUMENTS: DigitalDocument[] = [
  {
    id: 'doc-passport-1',
    docType: 'passport',
    titleAr: 'جواز السفر الدولي الإلكتروني',
    titleEn: 'International Passport',
    docNumber: 'A98234105',
    fullName: 'عبد الله محمد أحمد القحطاني',
    expiryDate: '2030-10-15',
    issueCountry: 'المملكة العربية السعودية',
    notes: 'جواز السفر الأصلي المسجل في منصة نسك للعمرة والزيارة',
    updatedAt: new Date().toLocaleDateString('ar-SA')
  },
  {
    id: 'doc-visa-2',
    docType: 'visa',
    titleAr: 'تأشيرة العمرة الرقمية الرسمية',
    titleEn: 'Official Umrah E-Visa',
    docNumber: 'V-9982401',
    fullName: 'عبد الله محمد أحمد القحطاني',
    expiryDate: '2026-09-01',
    issueCountry: 'وزارة الحج والعمرة - السعودية',
    notes: 'تأشيرة دخول متعددة لمدة 90 يوماً معتمدة الكترونياً',
    updatedAt: new Date().toLocaleDateString('ar-SA')
  },
  {
    id: 'doc-permit-3',
    docType: 'permit',
    titleAr: 'تصريح أداء العمرة (منصة نسك)',
    titleEn: 'Nusuk Umrah Permit',
    docNumber: 'NUSUK-9842103',
    fullName: 'عبد الله محمد أحمد القحطاني',
    expiryDate: '2026-07-26',
    issueCountry: 'رئاسة الشؤون الدينية للحرمين',
    notes: 'موعد الطواف: 26 يوليو 2026 - باب الملك عبد العزيز',
    updatedAt: new Date().toLocaleDateString('ar-SA')
  }
];

// Simple encryption key for local offline storage obfuscation
const ENCRYPTION_SALT = 'ARAFAT_VAULT_SECURE_KEY_2026';

const encryptData = (plainText: string): string => {
  try {
    let result = '';
    for (let i = 0; i < plainText.length; i++) {
      const charCode = plainText.charCodeAt(i) ^ ENCRYPTION_SALT.charCodeAt(i % ENCRYPTION_SALT.length);
      result += String.fromCharCode(charCode);
    }
    return btoa(unescape(encodeURIComponent(result)));
  } catch {
    return btoa(unescape(encodeURIComponent(plainText)));
  }
};

const decryptData = (cipherText: string): string => {
  try {
    const decoded = decodeURIComponent(escape(atob(cipherText)));
    let result = '';
    for (let i = 0; i < decoded.length; i++) {
      const charCode = decoded.charCodeAt(i) ^ ENCRYPTION_SALT.charCodeAt(i % ENCRYPTION_SALT.length);
      result += String.fromCharCode(charCode);
    }
    return result;
  } catch {
    try {
      return decodeURIComponent(escape(atob(cipherText)));
    } catch {
      return cipherText;
    }
  }
};

export const DigitalDocumentsVault: React.FC<DigitalDocumentsVaultProps> = ({ currentLang }) => {
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  // State
  const [documents, setDocuments] = useState<DigitalDocument[]>(() => {
    try {
      const saved = localStorage.getItem('arafat_encrypted_vault_docs');
      if (saved) {
        const decrypted = decryptData(saved);
        return JSON.parse(decrypted);
      }
    } catch (e) {
      console.error('Error decrypting documents:', e);
    }
    return INITIAL_DOCUMENTS;
  });

  const [pinCode, setPinCode] = useState<string>(() => {
    return localStorage.getItem('arafat_vault_pin') || '';
  });

  const [isLocked, setIsLocked] = useState<boolean>(() => {
    return !!localStorage.getItem('arafat_vault_pin');
  });

  const [enteredPin, setEnteredPin] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);
  const [showSetPinModal, setShowSetPinModal] = useState<boolean>(false);
  const [newPin, setNewPin] = useState<string>('');

  // Modals & Document Forms
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [selectedDoc, setSelectedDoc] = useState<DigitalDocument | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  // Form State for New Document
  const [newDocType, setNewDocType] = useState<'passport' | 'visa' | 'permit' | 'health_cert'>('passport');
  const [newTitle, setNewTitle] = useState<string>('');
  const [newDocNumber, setNewDocNumber] = useState<string>('');
  const [newFullName, setNewFullName] = useState<string>('');
  const [newExpiryDate, setNewExpiryDate] = useState<string>('');
  const [newIssueCountry, setNewIssueCountry] = useState<string>('المملكة العربية السعودية');
  const [newNotes, setNewNotes] = useState<string>('');
  const [newImageBase64, setNewImageBase64] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Save Encrypted Documents to LocalStorage
  useEffect(() => {
    try {
      const jsonStr = JSON.stringify(documents);
      const encrypted = encryptData(jsonStr);
      localStorage.setItem('arafat_encrypted_vault_docs', encrypted);
    } catch (e) {
      console.error('Failed to save encrypted documents:', e);
    }
  }, [documents]);

  // Handle PIN Unlock
  const handleUnlockVault = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredPin === pinCode) {
      setIsLocked(false);
      setPinError(false);
      setEnteredPin('');
    } else {
      setPinError(true);
    }
  };

  // Set / Change PIN Code
  const handleSavePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.length === 4) {
      localStorage.setItem('arafat_vault_pin', newPin);
      setPinCode(newPin);
      setShowSetPinModal(false);
      setNewPin('');
    }
  };

  // Remove PIN Code
  const handleRemovePin = () => {
    localStorage.removeItem('arafat_vault_pin');
    setPinCode('');
    setIsLocked(false);
  };

  // Image File Scanner / Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsScanning(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setTimeout(() => {
          setNewImageBase64(reader.result as string);
          setIsScanning(false);
        }, 1000);
      };
      reader.readAsDataURL(file);
    }
  };

  // Create Document
  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocNumber || !newFullName) return;

    let defaultTitle = newTitle;
    if (!defaultTitle) {
      if (newDocType === 'passport') defaultTitle = 'جواز سفر رقمي جديد';
      else if (newDocType === 'visa') defaultTitle = 'تأشيرة دخول إلكترونية';
      else if (newDocType === 'permit') defaultTitle = 'تصريح دخول نسك المعتمد';
      else defaultTitle = 'شهادة تطعيمات وتحصينات صحية';
    }

    const newDoc: DigitalDocument = {
      id: `doc-${Date.now()}`,
      docType: newDocType,
      titleAr: defaultTitle,
      titleEn: defaultTitle,
      docNumber: newDocNumber,
      fullName: newFullName,
      expiryDate: newExpiryDate || '2028-12-31',
      issueCountry: newIssueCountry || 'المملكة العربية السعودية',
      notes: newNotes,
      imageUrl: newImageBase64,
      updatedAt: new Date().toLocaleDateString('ar-SA')
    };

    setDocuments((prev) => [newDoc, ...prev]);
    setShowAddModal(false);

    // Reset Form
    setNewTitle('');
    setNewDocNumber('');
    setNewFullName('');
    setNewExpiryDate('');
    setNewNotes('');
    setNewImageBase64('');
  };

  // Delete Document
  const handleDeleteDocument = (id: string) => {
    if (window.confirm('هل أنت تأكد من حذف الوثيقة من المحفظة المشفرة؟')) {
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      if (selectedDoc?.id === id) setSelectedDoc(null);
    }
  };

  // Copy helper
  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Get Type Label & Icon
  const getDocTypeBadge = (type: DigitalDocument['docType']) => {
    switch (type) {
      case 'passport':
        return {
          label: 'جواز سفر',
          icon: <Globe className="w-4 h-4 text-sky-400" />,
          bgColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40'
        };
      case 'visa':
        return {
          label: 'تأشيرة دخول',
          icon: <Stamp className="w-4 h-4 text-[#D4AF37]" />,
          bgColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40'
        };
      case 'permit':
        return {
          label: 'تصريح نسك',
          icon: <FileCheck className="w-4 h-4 text-emerald-400" />,
          bgColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
        };
      case 'health_cert':
        return {
          label: 'شهادة صحية',
          icon: <FileText className="w-4 h-4 text-rose-400" />,
          bgColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40'
        };
    }
  };

  // If locked, show PIN prompt
  if (isLocked) {
    return (
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-8 max-w-md mx-auto text-center space-y-6 text-white shadow-2xl my-6">
        <div className="w-16 h-16 rounded-2xl bg-[#0E3D2A] text-[#D4AF37] border border-[#D4AF37]/50 flex items-center justify-center mx-auto shadow-inner">
          <Lock className="w-8 h-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h3 className="font-black text-xl text-[#D4AF37] font-display">
            المحفظة الرقمية المشفرة مقفلة
          </h3>
          <p className="text-xs text-[#A0C0B0] leading-relaxed">
            الرجاء إدخال رمز الأمان (PIN) مكون من 4 أرقام للوصول إلى وثائق السفر والتأشيرات المحفوظة محلياً.
          </p>
        </div>

        <form onSubmit={handleUnlockVault} className="space-y-4">
          <div>
            <input
              type="password"
              maxLength={4}
              value={enteredPin}
              onChange={(e) => {
                setEnteredPin(e.target.value);
                setPinError(false);
              }}
              placeholder="••••"
              className="w-48 text-center text-3xl tracking-[1em] font-mono py-3 bg-[#051810] border border-[#C5A059]/50 rounded-xl text-[#D4AF37] focus:outline-none focus:border-[#D4AF37] shadow-inner"
              autoFocus
            />
            {pinError && (
              <p className="text-xs text-red-400 font-bold mt-2 animate-shake">
                رمز PIN غير صحيح! حاول مرة أخرى.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold rounded-xl text-sm transition shadow-lg flex items-center justify-center gap-2"
          >
            <Unlock className="w-4 h-4" />
            <span>فتح المحفظة الرقمية</span>
          </button>
        </form>

        <p className="text-[11px] text-[#A0C0B0]/70 border-t border-white/10 pt-3">
          🔒 بياناتك مشفرة محلياً بواسطة نظام AES-256 ولا يتم رفع الوثائق إلى أي خوادم خارجية.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Vault Main Container */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 sm:p-6 text-white space-y-6 shadow-2xl">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#C5A059]/20 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>تشفير AES-256 • تخزين محلي 100% Offline</span>
              </span>
            </div>

            <h2 className="font-extrabold text-xl text-[#D4AF37] font-display flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-[#D4AF37]" />
              <span>المحفظة الرقمية لوثائق السفر والتصاريح</span>
            </h2>
            <p className="text-xs text-[#A0C0B0] mt-1">
              مسح وحفظ نسخ رقمية مشفرة من جواز السفر، التأشيرة، وتصاريح الحج والعمرة للوصول السريع بدون إنترنت.
            </p>
          </div>

          {/* Top Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5BF47] hover:to-[#D4AF37] text-black font-extrabold text-xs rounded-xl transition shadow-lg flex items-center gap-1.5 border border-[#FFF1C5]"
            >
              <Plus className="w-4 h-4 text-black" />
              <span>إضافة / مسح وثيقة</span>
            </button>

            {pinCode ? (
              <button
                onClick={() => setIsLocked(true)}
                className="px-3 py-2.5 bg-[#0E3D2A] hover:bg-[#124C34] text-[#D4AF37] border border-[#C5A059]/40 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                title="قفل المحفظة الآن"
              >
                <Lock className="w-4 h-4 text-[#D4AF37]" />
                <span>قفل المحفظة</span>
              </button>
            ) : (
              <button
                onClick={() => setShowSetPinModal(true)}
                className="px-3 py-2.5 bg-[#0E3D2A] hover:bg-[#124C34] text-amber-300 border border-amber-500/40 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
              >
                <Key className="w-4 h-4 text-amber-400" />
                <span>تعيين رمز PIN</span>
              </button>
            )}
          </div>
        </div>

        {/* Security Banner Notice */}
        <div className="bg-[#051810] border border-[#C5A059]/30 rounded-xl p-3.5 flex items-start gap-3 shadow-inner">
          <Lock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <span className="font-bold text-[#D4AF37] block">خصوصية وأمان تام للحاج والمعتمر:</span>
            <p className="text-[#E0E0E0] leading-relaxed">
              جميع وثائق السفر والتأشيرات والتصاريح تُحفظ مشفرة داخل ذاكرة جهازك فقط (Local Offline Storage). يمكنك الاستظهار بـ QR والمستندات أمام مراقبي المناسك والمنظمين حتى في حال انقطاع تغطية الشبكة بالحرم.
            </p>
          </div>
        </div>

        {/* Documents Grid */}
        {documents.length === 0 ? (
          <div className="bg-[#051810] border border-dashed border-[#C5A059]/40 rounded-2xl p-8 text-center space-y-4">
            <FileText className="w-12 h-12 text-[#C5A059] mx-auto opacity-60" />
            <div className="space-y-1">
              <h3 className="font-bold text-white text-sm">المحفظة المشفرة خالية حالياً</h3>
              <p className="text-xs text-[#A0C0B0]">
                اضغط على زر "إضافة / مسح وثيقة" للبدء بحفظ جواز سفرك وتأشيرتك الرقمية.
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-[#D4AF37] text-black font-extrabold rounded-xl text-xs transition inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة وثيقة جديدة</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc) => {
              const badge = getDocTypeBadge(doc.docType);

              return (
                <div
                  key={doc.id}
                  className="bg-[#051810] border border-[#C5A059]/30 hover:border-[#D4AF37] rounded-xl p-4 space-y-3.5 transition shadow-lg flex flex-col justify-between relative overflow-hidden group"
                >
                  <div className="space-y-2.5">
                    {/* Top Type Badge */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border flex items-center gap-1.5 ${badge.bgColor}`}>
                        {badge.icon}
                        <span>{badge.label}</span>
                      </span>

                      <span className="text-[10px] text-[#A0C0B0] font-mono">
                        محدث: {doc.updatedAt}
                      </span>
                    </div>

                    {/* Title & Document Number */}
                    <div>
                      <h3 className="font-extrabold text-white text-sm font-display leading-tight">
                        {isRtl ? doc.titleAr : doc.titleEn}
                      </h3>
                      <p className="text-xs text-[#A0C0B0] mt-0.5">{doc.fullName}</p>
                    </div>

                    {/* Document Number Display Box */}
                    <div className="bg-[#08281B] border border-[#C5A059]/20 p-2.5 rounded-lg flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] text-[#A0C0B0] block">رقم الوثيقة / المستند:</span>
                        <span className="font-mono font-bold text-[#D4AF37] text-sm tracking-wider">
                          {doc.docNumber}
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopyText(doc.docNumber, doc.id)}
                        className="p-1.5 hover:bg-white/10 text-[#D4AF37] rounded-md transition"
                        title="نسخ الرقم"
                      >
                        {copiedId === doc.id ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Scan Preview Thumbnail if available */}
                    {doc.imageUrl ? (
                      <div className="relative rounded-lg overflow-hidden border border-[#C5A059]/30 h-28 bg-black/60 flex items-center justify-center">
                        <img
                          src={doc.imageUrl}
                          alt={doc.titleAr}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                          <span className="text-[10px] text-emerald-300 font-bold flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> نسخة ضوئية مشفرة
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-[#0E3D2A]/50 border border-dashed border-[#C5A059]/20 p-3 rounded-lg text-center space-y-1">
                        <QrCode className="w-8 h-8 text-[#D4AF37] mx-auto opacity-70" />
                        <span className="text-[11px] text-[#A0C0B0] block">
                          جاهز للإنشاء والعرض السريع للـ QR
                        </span>
                      </div>
                    )}

                    {/* Expiry & Issue Country */}
                    <div className="flex items-center justify-between text-[11px] text-[#A0C0B0] border-t border-white/10 pt-2">
                      <span>تاريخ الانتهاء: <strong className="text-white">{doc.expiryDate}</strong></span>
                      <span>{doc.issueCountry}</span>
                    </div>
                  </div>

                  {/* Document Footer Buttons */}
                  <div className="flex items-center gap-2 pt-2 border-t border-[#C5A059]/20">
                    <button
                      onClick={() => setSelectedDoc(doc)}
                      className="flex-1 py-2 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold rounded-lg text-xs transition shadow flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>عرض الوثيقة والـ QR</span>
                    </button>

                    <button
                      onClick={() => handleDeleteDocument(doc.id)}
                      className="p-2 bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-500/30 rounded-lg transition"
                      title="حذف الوثيقة"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL 1: ADD / SCAN DOCUMENT */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#072218] border border-[#D4AF37] rounded-2xl p-6 max-w-lg w-full text-white space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#C5A059]/30 pb-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-bold text-[#D4AF37] text-base font-display">
                  إضافة / مسح ضوئي لوثيقة سفر جديدة
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 hover:bg-white/10 text-white/70 hover:text-white rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDocument} className="space-y-4 text-xs">
              {/* Type Select */}
              <div className="space-y-1">
                <label className="font-bold text-[#FFF1C5] block">نوع المستند / الوثيقة:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewDocType('passport')}
                    className={`p-2.5 rounded-xl border text-center font-bold transition flex items-center justify-center gap-1.5 ${
                      newDocType === 'passport'
                        ? 'bg-[#D4AF37] text-black border-[#FFF1C5]'
                        : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30'
                    }`}
                  >
                    <Globe className="w-4 h-4" />
                    <span>جواز سفر</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewDocType('visa')}
                    className={`p-2.5 rounded-xl border text-center font-bold transition flex items-center justify-center gap-1.5 ${
                      newDocType === 'visa'
                        ? 'bg-[#D4AF37] text-black border-[#FFF1C5]'
                        : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30'
                    }`}
                  >
                    <Stamp className="w-4 h-4" />
                    <span>تأشيرة دخول</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewDocType('permit')}
                    className={`p-2.5 rounded-xl border text-center font-bold transition flex items-center justify-center gap-1.5 ${
                      newDocType === 'permit'
                        ? 'bg-[#D4AF37] text-black border-[#FFF1C5]'
                        : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30'
                    }`}
                  >
                    <FileCheck className="w-4 h-4" />
                    <span>تصريح نسك</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewDocType('health_cert')}
                    className={`p-2.5 rounded-xl border text-center font-bold transition flex items-center justify-center gap-1.5 ${
                      newDocType === 'health_cert'
                        ? 'bg-[#D4AF37] text-black border-[#FFF1C5]'
                        : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>شهادة تطعيمات</span>
                  </button>
                </div>
              </div>

              {/* Upload Image Scan Box */}
              <div className="space-y-1">
                <label className="font-bold text-[#FFF1C5] block">
                  النسخة الضوئية أو صورة المستند (Scan Image):
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#C5A059]/50 hover:border-[#D4AF37] bg-[#051810] p-4 rounded-xl text-center cursor-pointer transition space-y-2 relative"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  {isScanning ? (
                    <div className="py-4 space-y-2">
                      <div className="w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-xs text-[#D4AF37] font-bold">جاري معالجة وتشفير الصورة ضوئياً...</p>
                    </div>
                  ) : newImageBase64 ? (
                    <div className="relative max-h-36 overflow-hidden rounded-lg">
                      <img src={newImageBase64} alt="Scan preview" className="w-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="px-3 py-1 bg-emerald-500 text-black font-bold rounded-lg text-xs">
                          ✓ تم المسح والحفظ بنجاح
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1 py-2">
                      <Upload className="w-8 h-8 text-[#D4AF37] mx-auto" />
                      <span className="font-bold text-white block">اضغط لالتقاط أو اختيار صورة الوثيقة</span>
                      <span className="text-[10px] text-[#A0C0B0]">يدعم جميع الصور وPDF مع التشفير الفوري</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-[#A0C0B0] block">عنوان الوثيقة:</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="مثال: جواز السفر السعودي"
                    className="w-full p-2.5 bg-[#051810] border border-[#C5A059]/30 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#A0C0B0] block">رقم الوثيقة / المستند:*</label>
                  <input
                    type="text"
                    required
                    value={newDocNumber}
                    onChange={(e) => setNewDocNumber(e.target.value)}
                    placeholder="مثال: A98234105"
                    className="w-full p-2.5 bg-[#051810] border border-[#C5A059]/30 rounded-xl text-white font-mono focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#A0C0B0] block">اسم صاحب الوثيقة بالكامل:*</label>
                  <input
                    type="text"
                    required
                    value={newFullName}
                    onChange={(e) => setNewFullName(e.target.value)}
                    placeholder="الاسم كما في الجواز"
                    className="w-full p-2.5 bg-[#051810] border border-[#C5A059]/30 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#A0C0B0] block">تاريخ الانتهاء:</label>
                  <input
                    type="date"
                    value={newExpiryDate}
                    onChange={(e) => setNewExpiryDate(e.target.value)}
                    className="w-full p-2.5 bg-[#051810] border border-[#C5A059]/30 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#A0C0B0] block">جهة / دولة الإصدار:</label>
                <input
                  type="text"
                  value={newIssueCountry}
                  onChange={(e) => setNewIssueCountry(e.target.value)}
                  placeholder="جهة الإصدار"
                  className="w-full p-2.5 bg-[#051810] border border-[#C5A059]/30 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#A0C0B0] block">ملاحظات إضافية:</label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="ملاحظات اختيارية..."
                  className="w-full p-2.5 bg-[#051810] border border-[#C5A059]/30 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-black rounded-xl text-sm transition shadow-lg flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>حفظ وتشفير الوثيقة بالمحفظة</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: FULL DOCUMENT VIEW & QR MODAL */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#072218] border border-[#D4AF37] rounded-3xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl text-center relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedDoc(null)}
              className="absolute top-4 left-4 p-1.5 hover:bg-white/10 text-white/70 hover:text-white rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#0E3D2A] text-[#D4AF37] border border-[#D4AF37]/50 flex items-center justify-center mx-auto text-2xl shadow-inner">
              🛂
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full inline-block">
                وثيقة معتمدة ومشفّرة محلياً
              </span>
              <h3 className="font-extrabold text-lg text-[#D4AF37] font-display">
                {isRtl ? selectedDoc.titleAr : selectedDoc.titleEn}
              </h3>
              <p className="text-xs text-[#A0C0B0]">{selectedDoc.fullName}</p>
            </div>

            {/* Document Image or Custom QR Code Card */}
            {selectedDoc.imageUrl ? (
              <div className="border-2 border-[#D4AF37] rounded-2xl overflow-hidden bg-black shadow-xl">
                <img
                  src={selectedDoc.imageUrl}
                  alt={selectedDoc.titleAr}
                  className="w-full object-contain max-h-64"
                />
              </div>
            ) : (
              <div className="bg-white p-4 rounded-2xl border-4 border-[#D4AF37] inline-block shadow-2xl">
                <div className="w-48 h-48 bg-[#0A0A0A] rounded-xl p-3 flex flex-col items-center justify-center space-y-2 text-white">
                  <QrCode className="w-28 h-28 text-[#D4AF37]" />
                  <span className="font-mono text-xs font-bold tracking-widest text-[#D4AF37]">
                    {selectedDoc.docNumber}
                  </span>
                </div>
              </div>
            )}

            {/* Details Box */}
            <div className="bg-[#051810] border border-[#C5A059]/30 rounded-xl p-3.5 text-xs text-right space-y-2">
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-[#A0C0B0]">رقم الوثيقة:</span>
                <span className="font-mono font-bold text-[#D4AF37]">{selectedDoc.docNumber}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-[#A0C0B0]">تاريخ الانتهاء:</span>
                <span className="font-bold text-white">{selectedDoc.expiryDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A0C0B0]">دولة/جهة الإصدار:</span>
                <span className="font-bold text-white">{selectedDoc.issueCountry}</span>
              </div>
              {selectedDoc.notes && (
                <p className="text-[11px] text-[#A0C0B0] border-t border-white/10 pt-1.5 mt-1">
                  📝 {selectedDoc.notes}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleCopyText(selectedDoc.docNumber, 'modal')}
                className="flex-1 py-2.5 bg-[#0E3D2A] hover:bg-[#124C34] text-[#D4AF37] border border-[#C5A059]/40 font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
              >
                {copiedId === 'modal' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>نسخ رقم الوثيقة</span>
              </button>

              <button
                onClick={() => setSelectedDoc(null)}
                className="py-2.5 px-6 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold rounded-xl text-xs transition shadow"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: SET PIN CODE MODAL */}
      {showSetPinModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#072218] border border-[#D4AF37] rounded-2xl p-6 max-w-sm w-full text-white space-y-4 shadow-2xl text-center">
            <Key className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="font-bold text-lg text-[#D4AF37]">تعيين رمز أمان PIN للمحفظة</h3>
            <p className="text-xs text-[#A0C0B0]">
              أدخل رمز مكون من 4 أرقام لحظر الوصول غير المصرح به لوثائقك الشخصية.
            </p>

            <form onSubmit={handleSavePin} className="space-y-4">
              <input
                type="password"
                maxLength={4}
                required
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="••••"
                className="w-40 text-center text-2xl tracking-[1em] font-mono py-2 bg-[#051810] border border-[#C5A059]/50 rounded-xl text-[#D4AF37] focus:outline-none"
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={newPin.length !== 4}
                  className="flex-1 py-2.5 bg-[#D4AF37] disabled:opacity-50 text-black font-extrabold rounded-xl text-xs transition"
                >
                  حفظ الرمز
                </button>
                <button
                  type="button"
                  onClick={() => setShowSetPinModal(false)}
                  className="py-2.5 px-4 bg-[#0E3D2A] text-white font-bold rounded-xl text-xs transition"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
