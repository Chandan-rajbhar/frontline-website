import { useState, useRef, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Upload,
  Bookmark,
  Settings,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  Trash2,
  X,
  Mail,
  Download,
  Loader2,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Coin3DViewer from '../components/Coin3DViewer';
import {
  PRODUCT_TYPES,
  METAL_FINISHES,
  COIN_SHAPES,
  EDGE_STYLES,
  EMBLEM_PRESETS,
  INSPIRATION_PRESETS,
  EDIT_TABS,
  QUICK_EDIT_CHIPS,
  DEFAULT_COIN_DESIGN,
} from '../data/coinForgeConfig';
import {
  generateCoinWithAI,
  parseBlueprintLocally,
  parseEditLocally,
  getSavedGeminiKey,
  saveGeminiKey,
} from '../services/geminiCoinApi';

const VAULT_STORAGE_KEY = 'fl_coin_vault';

const COLOR_HEX_MAP = {
  'tactical-black': '#1a1c20',
  black: '#1a1c20',
  blue: '#1e40af',
  navy: '#132a4a',
  'thin-blue-line': '#1d4ed8',
  red: '#b91c1c',
  crimson: '#8b1e24',
  gold: '#ffcd01',
  green: '#343916',
  olive: '#4b5320',
  white: '#f8fafc',
  cyan: '#00f0ff',
};

function toHexColor(val, fallback) {
  if (typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim())) return val.trim();
  if (typeof val === 'string') {
    const mapped = COLOR_HEX_MAP[val.trim().toLowerCase()];
    if (mapped) return mapped;
  }
  return fallback;
}

const PART_LABELS = {
  all: 'All Parts',
  'front-art': 'Front Center Emblem',
  'rim-text': 'Rim Text & Border',
  edge: 'Coin Edge',
  metal: 'Metal Finish',
  enamel: 'Enamel Colors',
  'back-art': 'Back Side Art',
  hardware: 'Hardware / Ribbon',
};

export default function GetAQuote() {
  const [step, setStep] = useState(1); // 1: Type, 2: Wish Prompt, 3: 3D Model
  const [design, setDesign] = useState(DEFAULT_COIN_DESIGN);
  const [wishPrompt, setWishPrompt] = useState(INSPIRATION_PRESETS[0].prompt);
  const [editTab, setEditTab] = useState('all');
  const [editPrompt, setEditPrompt] = useState('');
  const [activeSide, setActiveSide] = useState('front');
  const [tweaksOpen, setTweaksOpen] = useState(true);
  const [stagedDesign, setStagedDesign] = useState(DEFAULT_COIN_DESIGN);

  useEffect(() => {
    setStagedDesign(design);
  }, [design]);

  const stageTweak = (patch, label, value) => {
    setStagedDesign((prev) => ({ ...prev, ...patch }));
    setEditPrompt((prev) => {
      const lines = prev
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const prefix = `${label}:`;
      const nextLine = `${label}: ${value}`;
      const existingIdx = lines.findIndex((l) => l.toLowerCase().startsWith(prefix.toLowerCase()));
      if (existingIdx >= 0) {
        lines[existingIdx] = nextLine;
      } else {
        lines.push(nextLine);
      }
      return lines.join('\n');
    });
  };

  const [uploadedLogoUrl, setUploadedLogoUrl] = useState('');
  const [uploadedLogoName, setUploadedLogoName] = useState('');
  const [proofSnapshots, setProofSnapshots] = useState({ front: '', back: '' });

  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiStatusNote, setAiStatusNote] = useState('');

  // Vault & Settings Modals
  const [vault, setVault] = useState([]);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');

  // Quote Form
  const quoteSectionRef = useRef(null);
  const viewerRef = useRef(null);
  const [coinSize, setCoinSize] = useState('2.0"');
  const [coinThickness, setCoinThickness] = useState('3.5mm');
  const [quoteForm, setQuoteForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    quantity: '100',
    notes: '',
  });
  const [quotePrepared, setQuotePrepared] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(VAULT_STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) setVault(saved);
    } catch {
      // ignore
    }
    setApiKeyInput(getSavedGeminiKey());
  }, []);

  // Live AI Detected 3D Blueprint tags on Step 2
  const detectedBlueprintTags = useMemo(() => {
    const parsed = parseBlueprintLocally(wishPrompt || '', design.productType, DEFAULT_COIN_DESIGN);
    const finishLabel = METAL_FINISHES.find((f) => f.id === parsed.finish)?.label || parsed.finish;
    const shapeLabel = COIN_SHAPES.find((s) => s.id === parsed.shape)?.label || parsed.shape;
    const edgeLabel = EDGE_STYLES.find((e) => e.id === parsed.edgeStyle)?.label || parsed.edgeStyle;
    const tags = [finishLabel, `${shapeLabel} Shape`, `3D ${parsed.frontEmblem}`, edgeLabel];
    if (parsed.epoxyDome) tags.push('Epoxy Dome');
    if (parsed.glowInDark) tags.push('Glow-in-Dark');
    if (wishPrompt.toLowerCase().includes('thin blue line')) tags.push('Thin Blue Line');
    return tags;
  }, [wishPrompt, design.productType]);

  const persistVault = (items) => {
    setVault(items);
    try {
      localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  };

  const handleSaveToVault = () => {
    const entry = {
      id: Date.now().toString(),
      savedAt: new Date().toLocaleDateString(),
      design,
      preview: proofSnapshots.front || '',
    };
    persistVault([entry, ...vault]);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedLogoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedLogoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleForgeModel = async (e) => {
    if (e) e.preventDefault();
    if (!wishPrompt.trim()) {
      setAiError('Please enter a design description before generating.');
      return;
    }
    setIsGenerating(true);
    setAiError('');
    setAiStatusNote('');
    try {
      const { design: generated, source } = await generateCoinWithAI({
        userWish: wishPrompt,
        productType: design.productType,
      });
      setDesign((prev) => ({
        ...prev,
        ...generated,
        enamelPrimary: toHexColor(generated.enamelPrimary, prev.enamelPrimary),
        enamelSecondary: toHexColor(generated.enamelSecondary, prev.enamelSecondary),
        enamelAccent: toHexColor(generated.enamelAccent, prev.enamelAccent),
      }));
      setAiStatusNote(
        source === 'gemini-direct'
          ? 'Generated via Gemini AI (Custom API Key).'
          : 'Generated via Gemini 3.5 Flash Lite (Frontline AI Engine).'
      );
      setStep(3);
    } catch (err) {
      setAiError(
        `AI generation endpoint could not be reached (${err.message}). You can paste a Gemini API key in AI Settings or apply the built-in Local 3D Sculpting Engine below.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLocalSculptFallback = () => {
    const localDesign = parseBlueprintLocally(wishPrompt, design.productType, design);
    setDesign(localDesign);
    setAiError('');
    setAiStatusNote('Applied built-in 3D Sculpting Engine.');
    setStep(3);
  };

  const handleLocalEditFallback = () => {
    const updated = parseEditLocally(editPrompt, editTab, design);
    setDesign(updated);
    setAiError('');
    setAiStatusNote('Applied built-in 3D Sculpting Engine edit.');
    setEditPrompt('');
  };

  const handleApplyEdit = async (e) => {
    e.preventDefault();
    if (!editPrompt.trim()) {
      setAiError('Describe the edit you want to apply.');
      return;
    }
    setIsGenerating(true);
    setAiError('');
    setAiStatusNote('');
    try {
      const { design: updated, source } = await generateCoinWithAI({
        userWish: editPrompt,
        productType: design.productType,
        currentDesign: design,
        editTarget: editTab,
      });
      setDesign((prev) => ({
        ...prev,
        ...updated,
        enamelPrimary: toHexColor(updated.enamelPrimary, prev.enamelPrimary),
        enamelSecondary: toHexColor(updated.enamelSecondary, prev.enamelSecondary),
        enamelAccent: toHexColor(updated.enamelAccent, prev.enamelAccent),
      }));
      setAiStatusNote(
        source === 'gemini-direct'
          ? 'Updated via Gemini AI (Custom API Key).'
          : 'Updated via Gemini 3.5 Flash Lite.'
      );
      setEditPrompt('');
    } catch (err) {
      setAiError(
        `AI edit endpoint could not be reached (${err.message}). You can adjust any finish, shape, edge, or text in Quick Tweaks below, or apply the Local 3D Sculpting Engine.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrepareQuote = (e) => {
    e.preventDefault();
    setQuotePrepared(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Custom Coin Quote Request - ${quoteForm.organization || quoteForm.fullName}`
    );
    const body = encodeURIComponent(
      `Full Name: ${quoteForm.fullName}\nEmail: ${quoteForm.email}\nPhone: ${
        quoteForm.phone
      }\nOrganization: ${quoteForm.organization}\nQuantity: ${
        quoteForm.quantity
      }\nSize & Thickness: ${coinSize} / ${coinThickness}\n\n--- 3D COIN SPECIFICATION ---\nTitle: ${
        design.title
      }\nProduct Type: ${design.productType}\nShape: ${design.shape}\nMetal Finish: ${
        design.finish
      }\nEdge Style: ${design.edgeStyle}\nRelief: ${design.relief}\nFront Text: ${
        design.frontTopText
      } / ${design.frontBottomText}\nBack Text: ${design.backTopText} / ${
        design.backBottomText
      }\nUploaded Logo: ${uploadedLogoName || 'None'}\nAdditional Notes: ${quoteForm.notes}`
    );
    return `mailto:info@frontlinecoinsusa.com?subject=${subject}&body=${body}`;
  };

  const handleDownloadQuotePackage = () => {
    const payload = {
      submittedAt: new Date().toISOString(),
      contact: quoteForm,
      specifications: {
        coinSize,
        coinThickness,
        uploadedLogoName: uploadedLogoName || null,
        design,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `frontline-quote-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const selectedProductName =
    PRODUCT_TYPES.find((p) => p.id === design.productType)?.name || 'CHALLENGE COINS';

  return (
    <div className="w-full bg-white overflow-x-hidden">
      <PageHero
        h1="DESIGN YOUR CUSTOM CHALLENGE COIN"
        h2="AI CUSTOM COIN FORGE & QUOTE STUDIO"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-5.webp"
      />

      {/* Stepper Header Bar (Matching 1 Type -> 2 Wish Prompt -> 3 3D Model) */}
      <section className="w-full bg-[#343916] text-white px-4 sm:px-6 md:px-[55px] py-5 border-b-4 border-[#ffcd01]">
        <div className="max-w-[1320px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { num: 1, label: '1 Type' },
              { num: 2, label: '2 Wish Prompt' },
              { num: 3, label: '3 3D Model' },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStep(s.num)}
                  className={`px-4 py-2 rounded-[6px] font-oswald text-[15px] uppercase transition-colors ${
                    step === s.num
                      ? 'bg-[#ffcd01] text-[#343916] font-semibold'
                      : 'bg-[#4b5320] text-[#f0f0f0] hover:bg-[#5c6628]'
                  }`}
                >
                  {s.label}
                </button>
                {idx < 2 && <span className="text-[#ffcd01] font-bold">›</span>}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setVaultOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[6px] bg-[#4b5320] hover:bg-[#ffcd01] hover:text-[#343916] text-white font-oswald text-[14px] uppercase transition-colors"
            >
              <Bookmark className="w-4 h-4" /> Minted Vault ({vault.length})
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[6px] bg-[#4b5320] hover:bg-[#ffcd01] hover:text-[#343916] text-white font-oswald text-[14px] uppercase transition-colors"
            >
              <Settings className="w-4 h-4" /> AI Settings
            </button>
          </div>
        </div>
      </section>

      {/* STEP-WISE PAGES */}
      <section className="w-full bg-[#f0f0f0] px-4 sm:px-6 md:px-[55px] py-10">
        {/* STEP 1 PAGE: CHOOSE PRODUCT */}
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-[980px] mx-auto bg-white border border-gray-200 shadow-md p-6 md:p-10 space-y-6"
          >
            <div className="text-center">
              <p className="font-oswald text-[14px] text-[#4b5320] uppercase tracking-wider">
                Step 1 of 3
              </p>
              <h2 className="font-oswald text-[34px] md:text-[44px] text-[#343916] uppercase">
                CHOOSE PRODUCT
              </h2>
              <p className="font-sans text-[16px] text-[#404040] mt-1">
                Bring your idea to life. Select your custom metalwork category to begin.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="radiogroup">
              {PRODUCT_TYPES.map((prod) => {
                const selected = design.productType === prod.id;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDesign((prev) => ({ ...prev, productType: prod.id }))}
                    className={`p-5 text-left border-2 rounded-[8px] transition-all flex flex-col justify-between ${
                      selected
                        ? 'border-[#4b5320] bg-[#4b5320]/10 shadow-md'
                        : 'border-gray-200 bg-white hover:border-[#4b5320]/50'
                    }`}
                  >
                    <div>
                      {prod.badge && (
                        <span className="inline-block mb-2 px-2.5 py-0.5 bg-[#ffcd01] text-[#343916] font-oswald text-[11px] font-semibold uppercase rounded-[3px]">
                          {prod.badge}
                        </span>
                      )}
                      <h3 className="font-oswald text-[22px] text-[#343916]">{prod.name}</h3>
                      <p className="font-sans text-[14px] text-[#404040] mt-1.5">{prod.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="fl-btn-gold w-full sm:w-[280px] h-[52px]"
              >
                CONTINUE
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2 PAGE: PROMPT YOUR WISH */}
        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-[920px] mx-auto bg-white border border-gray-200 shadow-md p-6 md:p-10 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
              <div>
                <p className="font-oswald text-[14px] text-[#4b5320] uppercase tracking-wider">
                  Step 2 of 3
                </p>
                <h2 className="font-oswald text-[32px] md:text-[42px] text-[#343916] uppercase">
                  PROMPT YOUR WISH
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-1.5 bg-[#f0f0f0] border border-gray-300 rounded-full font-oswald text-[13px] text-[#343916] uppercase hover:border-[#4b5320]"
              >
                {selectedProductName} • Change
              </button>
            </div>

            {aiError && (
              <div className="p-4 bg-red-50 border border-red-300 text-red-900 rounded-[6px] space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <p className="font-sans text-[14px] leading-relaxed">{aiError}</p>
                </div>
                <button
                  type="button"
                  onClick={handleLocalSculptFallback}
                  className="px-4 py-2 bg-[#343916] text-[#ffcd01] font-oswald text-[13px] uppercase rounded-[4px]"
                >
                  Apply Local 3D Sculpting Engine
                </button>
              </div>
            )}

            <form onSubmit={handleForgeModel} className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="ai-wish-prompt"
                    className="font-oswald text-[16px] text-[#4b5320] uppercase"
                  >
                    Gemini + 3D Forge
                  </label>
                  <button
                    type="button"
                    onClick={() => setWishPrompt('')}
                    className="font-sans text-[13px] text-gray-500 hover:text-black underline"
                  >
                    Clear
                  </button>
                </div>
                <textarea
                  id="ai-wish-prompt"
                  rows={4}
                  value={wishPrompt}
                  onChange={(e) => setWishPrompt(e.target.value)}
                  placeholder='Describe your custom coin, metal finish, shape, emblem, and text in "quotes"...'
                  className="w-full p-4 border border-gray-300 rounded-[6px] font-sans text-[16px] focus:outline-none focus:ring-2 focus:ring-[#4b5320]"
                />
                <p className="font-sans text-[12px] text-gray-500 mt-1.5">
                  Tip: Wrap coin lettering in &quot;quotes&quot;
                </p>
              </div>

              {/* AI Detected 3D Blueprint (Live Parsed Tags) */}
              <div className="p-4 bg-[#343916]/5 border border-[#4b5320]/30 rounded-[6px]">
                <p className="font-oswald text-[13px] text-[#4b5320] uppercase mb-2">
                  AI Detected 3D Blueprint
                </p>
                <div className="flex flex-wrap gap-2">
                  {detectedBlueprintTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#343916] text-[#ffcd01] font-oswald text-[12px] uppercase rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Logo / Image Upload */}
              <div className="p-4 bg-[#f7f7f7] border border-dashed border-[#4b5320]/50 rounded-[6px]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-oswald text-[15px] text-[#343916] uppercase">
                      Upload Logo or Reference Artwork (Optional)
                    </p>
                    <p className="font-sans text-[13px] text-[#404040]">
                      {uploadedLogoName
                        ? `Loaded: ${uploadedLogoName}`
                        : 'PNG, JPG, or SVG — applied directly to the 3D coin front face & attached to quote'}
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#343916] text-[#ffcd01] font-oswald text-[13px] uppercase rounded-[4px] cursor-pointer hover:bg-[#4b5320]">
                    <Upload className="w-4 h-4" />
                    <span>Upload Logo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Inspiration Presets */}
              <div>
                <p className="font-oswald text-[14px] text-[#4b5320] uppercase mb-2">
                  Tap to Try an Inspiration
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {INSPIRATION_PRESETS.map((preset) => (
                    <button
                      key={preset.title}
                      type="button"
                      onClick={() => setWishPrompt(preset.prompt)}
                      className="p-3.5 text-left border border-gray-200 rounded-[6px] hover:border-[#4b5320] hover:bg-[#4b5320]/5 transition-colors"
                    >
                      <p className="font-oswald text-[15px] text-[#343916]">{preset.title}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 border border-gray-300 font-oswald text-[14px] uppercase rounded-[6px]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="fl-btn-gold flex-1 sm:flex-none sm:w-[280px] h-[52px] gap-2 disabled:opacity-60"
                >
                  {isGenerating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  <span>{isGenerating ? 'FORGING 3D MODEL...' : 'FORGE 3D MODEL'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* STEP 3 PAGE: 3D MODEL STUDIO & CUSTOMIZER */}
        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-[1340px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* LEFT COLUMN: Interactive 3D Coin Preview */}
            <div className="lg:col-span-6 lg:sticky lg:top-6 space-y-4">
              <div className="relative">
                <Coin3DViewer
                  ref={viewerRef}
                  design={design}
                  uploadedLogoUrl={uploadedLogoUrl}
                  onSnapshotsReady={setProofSnapshots}
                  onSelectPart={(partId) => {
                    setEditTab(partId);
                    if (partId === 'back-art') setActiveSide('back');
                    if (partId === 'front-art') setActiveSide('front');
                  }}
                />
                {isGenerating && (
                  <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center text-white rounded-[8px] z-20">
                    <Loader2 className="w-10 h-10 text-[#ffcd01] animate-spin mb-3" />
                    <p className="font-oswald text-[20px] uppercase text-[#ffcd01]">
                      Forging Your 3D Coin...
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-white p-5 border border-gray-200 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-oswald text-[22px] text-[#4b5320] uppercase">
                      {design.title}
                    </h3>
                    <p className="font-sans text-[14px] text-[#404040] mt-1">{design.aiSummary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveToVault}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[#4b5320] text-[#4b5320] hover:bg-[#4b5320] hover:text-white font-oswald text-[13px] uppercase transition-colors"
                  >
                    <Bookmark className="w-3.5 h-3.5" /> Save to Vault
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => quoteSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="fl-btn-gold w-full h-[52px]"
                >
                  REQUEST YOUR QUOTE
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Part-Targeted AI Edit & Quick Tweaks */}
            <div className="lg:col-span-6 bg-white border border-gray-200 shadow-sm p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                <div>
                  <p className="font-oswald text-[13px] text-[#4b5320] uppercase">Step 3 of 3</p>
                  <h2 className="font-oswald text-[28px] text-[#343916] uppercase">
                    3D Model Studio
                  </h2>
                </div>
                <div className="flex rounded-[6px] overflow-hidden border border-[#4b5320]">
                  {['front', 'back'].map((side) => (
                    <button
                      key={side}
                      type="button"
                      onClick={() => setActiveSide(side)}
                      className={`px-4 py-1.5 font-oswald text-[13px] uppercase ${
                        activeSide === side
                          ? 'bg-[#4b5320] text-[#ffcd01]'
                          : 'bg-white text-[#343916]'
                      }`}
                    >
                      {side} Design
                    </button>
                  ))}
                </div>
              </div>

              {aiError && (
                <div className="p-4 bg-red-50 border border-red-300 text-red-900 rounded-[6px] space-y-2.5">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <p className="font-sans text-[13px]">{aiError}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLocalEditFallback}
                    className="px-4 py-2 bg-[#343916] text-[#ffcd01] font-oswald text-[13px] uppercase rounded-[4px]"
                  >
                    Apply Local 3D Sculpting Engine
                  </button>
                </div>
              )}

              {aiStatusNote && !aiError && (
                <div className="p-3 bg-[#4b5320]/10 border border-[#4b5320] text-[#343916] rounded-[6px] flex items-center gap-2 font-sans text-[13px]">
                  <CheckCircle2 className="w-4 h-4 text-[#4b5320] shrink-0" />
                  <span>{aiStatusNote}</span>
                </div>
              )}

              {/* Part-Targeted AI Edit Tabs */}
              <form onSubmit={handleApplyEdit} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-oswald text-[13px] text-[#4b5320] uppercase">
                    Editing: {PART_LABELS[editTab] || editTab}
                  </span>
                  {editTab !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setEditTab('all')}
                      className="font-sans text-[12px] text-[#4b5320] underline"
                    >
                      Reset to All
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {EDIT_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setEditTab(tab.id)}
                      className={`px-3 py-1 rounded-[4px] font-oswald text-[12px] uppercase ${
                        editTab === tab.id
                          ? 'bg-[#343916] text-[#ffcd01]'
                          : 'bg-[#f0f0f0] text-[#353434] hover:bg-gray-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <textarea
                  rows={3}
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  placeholder={`Describe any ${PART_LABELS[editTab]} change, or click Quick Tweaks below to stage edits...`}
                  className="w-full p-3 border border-gray-300 rounded-[6px] font-sans text-[14px]"
                />

                <div className="flex flex-wrap gap-1.5">
                  {QUICK_EDIT_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setEditPrompt(chip)}
                      className="px-2.5 py-1 bg-[#f7f7f7] border border-gray-200 rounded-full font-sans text-[12px] text-[#353434] hover:border-[#4b5320]"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={isGenerating}
                  className="fl-btn-gold w-full h-[46px] gap-2 disabled:opacity-60"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isGenerating
                      ? 'UPDATING...'
                      : editTab === 'all'
                      ? 'Apply Edit'
                      : `Update ${EDIT_TABS.find((t) => t.id === editTab)?.label}`}
                  </span>
                </button>
              </form>

              {/* Quick Finish, Shape & Part Tweaks */}
              <div className="border border-gray-200 rounded-[6px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setTweaksOpen((p) => !p)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-[#343916] text-[#ffcd01] font-oswald text-[16px] uppercase"
                >
                  <span>Quick Finish, Shape &amp; Part Tweaks</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${tweaksOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {tweaksOpen && (
                  <div className="p-4 space-y-5 bg-[#fafafa]">
                    {/* Metal Finish */}
                    <div>
                      <p className="font-oswald text-[13px] text-[#4b5320] uppercase mb-2">
                        Metal Finish
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {METAL_FINISHES.map((fin) => (
                          <button
                            key={fin.id}
                            type="button"
                            onClick={() =>
                              stageTweak({ finish: fin.id }, 'Metal Finish', fin.label)
                            }
                            className={`flex items-center gap-2 px-3 py-2 rounded-[4px] border font-sans text-[12px] ${
                              stagedDesign.finish === fin.id
                                ? 'border-[#4b5320] bg-[#4b5320] text-white font-semibold'
                                : 'border-gray-300 bg-white text-[#353434]'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                              style={{ backgroundColor: fin.color }}
                            />
                            <span>{fin.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Silhouette Shape */}
                    <div>
                      <p className="font-oswald text-[13px] text-[#4b5320] uppercase mb-2">
                        Silhouette Shape
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {COIN_SHAPES.map((sh) => (
                          <button
                            key={sh.id}
                            type="button"
                            onClick={() =>
                              stageTweak({ shape: sh.id }, 'Silhouette Shape', sh.label)
                            }
                            className={`px-3 py-1.5 rounded-[4px] border font-sans text-[12px] ${
                              stagedDesign.shape === sh.id
                                ? 'border-[#4b5320] bg-[#4b5320] text-white font-semibold'
                                : 'border-gray-300 bg-white text-[#353434]'
                            }`}
                          >
                            {sh.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Edge Style */}
                    <div>
                      <p className="font-oswald text-[13px] text-[#4b5320] uppercase mb-2">
                        Edge Style
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {EDGE_STYLES.map((ed) => (
                          <button
                            key={ed.id}
                            type="button"
                            onClick={() =>
                              stageTweak({ edgeStyle: ed.id }, 'Edge Style', ed.label)
                            }
                            className={`px-3 py-1.5 rounded-[4px] border font-sans text-[12px] ${
                              stagedDesign.edgeStyle === ed.id
                                ? 'border-[#4b5320] bg-[#4b5320] text-white font-semibold'
                                : 'border-gray-300 bg-white text-[#353434]'
                            }`}
                          >
                            {ed.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Active Side Text & Emblem */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-oswald text-[12px] text-[#4b5320] uppercase mb-1">
                          {activeSide === 'front' ? 'Front Top Text' : 'Back Top Text'}
                        </label>
                        <input
                          type="text"
                          value={
                            activeSide === 'front'
                              ? stagedDesign.frontTopText
                              : stagedDesign.backTopText
                          }
                          onChange={(e) =>
                            stageTweak(
                              {
                                [activeSide === 'front' ? 'frontTopText' : 'backTopText']:
                                  e.target.value,
                              },
                              activeSide === 'front' ? 'Front Top Text' : 'Back Top Text',
                              `"${e.target.value}"`
                            )
                          }
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-[4px] font-sans text-[13px]"
                        />
                      </div>
                      <div>
                        <label className="block font-oswald text-[12px] text-[#4b5320] uppercase mb-1">
                          {activeSide === 'front' ? 'Front Bottom Text' : 'Back Bottom Text'}
                        </label>
                        <input
                          type="text"
                          value={
                            activeSide === 'front'
                              ? stagedDesign.frontBottomText
                              : stagedDesign.backBottomText
                          }
                          onChange={(e) =>
                            stageTweak(
                              {
                                [activeSide === 'front' ? 'frontBottomText' : 'backBottomText']:
                                  e.target.value,
                              },
                              activeSide === 'front' ? 'Front Bottom Text' : 'Back Bottom Text',
                              `"${e.target.value}"`
                            )
                          }
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-[4px] font-sans text-[13px]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-oswald text-[12px] text-[#4b5320] uppercase mb-1">
                          {activeSide === 'front' ? 'Front Emblem' : 'Back Emblem'}
                        </label>
                        <select
                          value={
                            activeSide === 'front'
                              ? stagedDesign.frontEmblem
                              : stagedDesign.backEmblem
                          }
                          onChange={(e) =>
                            stageTweak(
                              {
                                [activeSide === 'front' ? 'frontEmblem' : 'backEmblem']:
                                  e.target.value,
                              },
                              activeSide === 'front' ? 'Front Emblem' : 'Back Emblem',
                              e.target.value
                            )
                          }
                          className="w-full px-2.5 py-2 bg-white border border-gray-300 rounded-[4px] font-sans text-[13px]"
                        >
                          {EMBLEM_PRESETS.map((em) => (
                            <option key={em} value={em}>
                              {em}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-oswald text-[12px] text-[#4b5320] uppercase mb-1">
                          Enamel Primary
                        </label>
                        <input
                          type="color"
                          value={stagedDesign.enamelPrimary}
                          onChange={(e) =>
                            stageTweak(
                              { enamelPrimary: e.target.value },
                              'Enamel Primary',
                              e.target.value
                            )
                          }
                          className="w-full h-[38px] p-1 bg-white border border-gray-300 rounded-[4px]"
                        />
                      </div>
                      <div>
                        <label className="block font-oswald text-[12px] text-[#4b5320] uppercase mb-1">
                          Enamel Accent
                        </label>
                        <input
                          type="color"
                          value={stagedDesign.enamelAccent}
                          onChange={(e) =>
                            stageTweak(
                              { enamelAccent: e.target.value },
                              'Enamel Accent',
                              e.target.value
                            )
                          }
                          className="w-full h-[38px] p-1 bg-white border border-gray-300 rounded-[4px]"
                        />
                      </div>
                    </div>

                    {/* Size & Thickness */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-oswald text-[12px] text-[#4b5320] uppercase mb-1">
                          Coin Size
                        </label>
                        <select
                          value={coinSize}
                          onChange={(e) => setCoinSize(e.target.value)}
                          className="w-full px-2.5 py-2 bg-white border border-gray-300 rounded-[4px] font-sans text-[13px]"
                        >
                          <option>1.75&quot;</option>
                          <option>2.0&quot;</option>
                          <option>2.25&quot;</option>
                          <option>2.5&quot;</option>
                          <option>3.0&quot;</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-oswald text-[12px] text-[#4b5320] uppercase mb-1">
                          Thickness
                        </label>
                        <select
                          value={coinThickness}
                          onChange={(e) => setCoinThickness(e.target.value)}
                          className="w-full px-2.5 py-2 bg-white border border-gray-300 rounded-[4px] font-sans text-[13px]"
                        >
                          <option>3.0mm</option>
                          <option>3.5mm</option>
                          <option>4.0mm</option>
                        </select>
                      </div>
                    </div>

                    {/* Coating & Effects */}
                    <div className="flex flex-wrap gap-3 pt-1">
                      <label className="inline-flex items-center gap-2 font-sans text-[13px] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={stagedDesign.epoxyDome}
                          onChange={(e) =>
                            stageTweak(
                              { epoxyDome: e.target.checked },
                              'Epoxy Dome',
                              e.target.checked ? 'Enabled' : 'Disabled'
                            )
                          }
                        />
                        <span>Epoxy Dome</span>
                      </label>
                      <label className="inline-flex items-center gap-2 font-sans text-[13px] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={stagedDesign.glowInDark}
                          onChange={(e) =>
                            stageTweak(
                              { glowInDark: e.target.checked },
                              'Glow-in-Dark Enamel',
                              e.target.checked ? 'Enabled' : 'Disabled'
                            )
                          }
                        />
                        <span>Glow-in-Dark Enamel</span>
                      </label>
                      <label className="inline-flex items-center gap-2 font-sans text-[13px] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={stagedDesign.relief === '3d-sculpted'}
                          onChange={(e) =>
                            stageTweak(
                              { relief: e.target.checked ? '3d-sculpted' : '2d-classic' },
                              'Relief',
                              e.target.checked ? '3D Sculpted' : '2D Classic'
                            )
                          }
                        />
                        <span>3D Sculpted Relief</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </section>

      {/* REQUEST YOUR QUOTE Section (Shown on Step 3 or accessible below) */}
      {step === 3 && (
        <section
          ref={quoteSectionRef}
          className="w-full bg-[#343916] text-white px-6 md:px-[71.25px] py-[71.25px]"
        >
          <div className="max-w-[1050px] mx-auto bg-white text-[#353434] p-6 md:p-10 shadow-xl">
            <div className="text-center mb-8">
              <h2 className="font-oswald text-[36px] md:text-[46px] text-[#4b5320] uppercase">
                REQUEST YOUR QUOTE
              </h2>
              <p className="font-sans text-[16px] text-[#404040] mt-2">
                Your custom Front &amp; Back 3D design specifications are automatically attached
                below.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 p-4 bg-[#f0f0f0] mb-8 rounded-[6px]">
              {proofSnapshots.front && (
                <div className="text-center">
                  <img
                    src={proofSnapshots.front}
                    alt="Attached Front Design"
                    className="w-24 h-24 rounded-full border-2 border-[#4b5320] mx-auto"
                  />
                  <span className="font-oswald text-[12px] text-[#343916] uppercase">
                    Front Design
                  </span>
                </div>
              )}
              {proofSnapshots.back && (
                <div className="text-center">
                  <img
                    src={proofSnapshots.back}
                    alt="Attached Back Design"
                    className="w-24 h-24 rounded-full border-2 border-[#4b5320] mx-auto"
                  />
                  <span className="font-oswald text-[12px] text-[#343916] uppercase">
                    Back Design
                  </span>
                </div>
              )}
              <div className="font-sans text-[13px] text-[#353434] space-y-1">
                <p>
                  <strong>Finish:</strong> {design.finish} | <strong>Shape:</strong> {design.shape}
                </p>
                <p>
                  <strong>Edge:</strong> {design.edgeStyle} | <strong>Size:</strong> {coinSize} (
                  {coinThickness})
                </p>
                <p>
                  <strong>Logo Attached:</strong> {uploadedLogoName || 'Using 3D sculpted emblem'}
                </p>
              </div>
            </div>

            <form onSubmit={handlePrepareQuote} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-fullname" className="block font-sans text-[14px] font-semibold mb-1">
                    Full Name *
                  </label>
                  <input
                    id="q-fullname"
                    name="fullName"
                    type="text"
                    required
                    value={quoteForm.fullName}
                    onChange={(e) => setQuoteForm({ ...quoteForm, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                  />
                </div>
                <div>
                  <label htmlFor="q-email" className="block font-sans text-[14px] font-semibold mb-1">
                    Email Address *
                  </label>
                  <input
                    id="q-email"
                    name="email"
                    type="email"
                    required
                    value={quoteForm.email}
                    onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-phone" className="block font-sans text-[14px] font-semibold mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="q-phone"
                    name="phone"
                    type="tel"
                    required
                    value={quoteForm.phone}
                    onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                  />
                </div>
                <div>
                  <label htmlFor="q-org" className="block font-sans text-[14px] font-semibold mb-1">
                    Organization / Department
                  </label>
                  <input
                    id="q-org"
                    name="organization"
                    type="text"
                    value={quoteForm.organization}
                    onChange={(e) => setQuoteForm({ ...quoteForm, organization: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-qty" className="block font-sans text-[14px] font-semibold mb-1">
                    Coin Quantity *
                  </label>
                  <select
                    id="q-qty"
                    name="quantity"
                    value={quoteForm.quantity}
                    onChange={(e) => setQuoteForm({ ...quoteForm, quantity: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                  >
                    <option value="50">50 Coins</option>
                    <option value="100">100 Coins</option>
                    <option value="250">250 Coins</option>
                    <option value="500">500 Coins</option>
                    <option value="1000+">1,000+ Coins</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="q-size" className="block font-sans text-[14px] font-semibold mb-1">
                    Coin Size
                  </label>
                  <select
                    id="q-size"
                    name="coinSize"
                    value={coinSize}
                    onChange={(e) => setCoinSize(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                  >
                    <option>1.75&quot;</option>
                    <option>2.0&quot;</option>
                    <option>2.25&quot;</option>
                    <option>2.5&quot;</option>
                    <option>3.0&quot;</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="q-notes" className="block font-sans text-[14px] font-semibold mb-1">
                  Additional Requirements
                </label>
                <textarea
                  id="q-notes"
                  name="notes"
                  rows={3}
                  value={quoteForm.notes}
                  onChange={(e) => setQuoteForm({ ...quoteForm, notes: e.target.value })}
                  placeholder="Event deadline, packaging, sequential numbering, or special instructions..."
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                />
              </div>

              <button type="submit" className="fl-btn-gold w-full md:w-[300px] h-[52px]">
                REQUEST YOUR QUOTE
              </button>
            </form>

            {quotePrepared && (
              <div className="mt-6 p-5 bg-[#4b5320]/10 border border-[#4b5320] rounded-[6px] space-y-3">
                <p className="font-oswald text-[20px] text-[#343916] uppercase">
                  Quote &amp; 3D Design Package Ready
                </p>
                <p className="font-sans text-[14px] text-[#353434]">
                  Note: This frontend build does not have a live backend quote-submission API
                  connected. Use the buttons below to email your complete quote + 3D specifications
                  directly to our team or download your specification file.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href={buildMailtoHref()} className="fl-btn-gold h-[46px] gap-2">
                    <Mail className="w-4 h-4" /> Email Quote to info@frontlinecoinsusa.com
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadQuotePackage}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#343916] text-white font-oswald text-[13px] uppercase rounded-[6px]"
                  >
                    <Download className="w-4 h-4" /> Download Quote Spec (.JSON)
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Minted Vault Modal */}
      {vaultOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-[650px] w-full p-6 relative max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setVaultOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="font-oswald text-[26px] text-[#4b5320] uppercase mb-4">
              Minted Vault ({vault.length})
            </h3>
            {vault.length === 0 ? (
              <p className="font-sans text-[15px] text-gray-500">
                No saved coins yet. Save a design in Step 3 to store it here.
              </p>
            ) : (
              <div className="space-y-3">
                {vault.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 p-3 border border-gray-200"
                  >
                    <div className="flex items-center gap-3">
                      {item.preview && (
                        <img
                          src={item.preview}
                          alt={item.design.title}
                          className="w-12 h-12 rounded-full border"
                        />
                      )}
                      <div>
                        <p className="font-oswald text-[16px] text-[#343916]">
                          {item.design.title}
                        </p>
                        <p className="font-sans text-[12px] text-gray-500">Saved {item.savedAt}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setDesign(item.design);
                          setStep(3);
                          setVaultOpen(false);
                        }}
                        className="px-3 py-1.5 bg-[#4b5320] text-white font-oswald text-[12px] uppercase"
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() => persistVault(vault.filter((v) => v.id !== item.id))}
                        className="p-1.5 text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Engine Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-[520px] w-full p-6 relative">
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="font-oswald text-[26px] text-[#4b5320] uppercase mb-3">
              AI Engine Settings
            </h3>
            <p className="font-sans text-[14px] text-[#404040] mb-4">
              Powered by Gemini 3.5 Flash Lite via the Frontline AI proxy, or paste your own
              Gemini API key below for direct generation.
            </p>
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="Paste Gemini API key (optional)..."
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px] mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  saveGeminiKey('');
                  setApiKeyInput('');
                }}
                className="px-4 py-2 border border-gray-300 font-oswald text-[13px] uppercase"
              >
                Clear Key
              </button>
              <button
                type="button"
                onClick={() => {
                  saveGeminiKey(apiKeyInput);
                  setSettingsOpen(false);
                }}
                className="fl-btn-gold h-[42px]"
              >
                SAVE &amp; DONE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
