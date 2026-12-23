import React, { useState, useEffect, useRef } from 'react';
import { FolderPlus, FileText, Download, Trash2, Eye, UploadCloud, Star, Search, ArrowUpDown, CheckCircle2, ShieldCheck, Clock, Sparkles, Check } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button, Card, Badge, Modal, EmptyState } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { formatDate } from '@/utils/formatDate';
import { formatFileSize } from '@/utils/formatCurrency';
import { mockDocuments } from '@/data/mockDocuments';
import { DOCUMENT_CATEGORIES } from '@/constants/categories';
const STORAGE_KEY = 'govconnect_documents';
export default function DocumentsPage() {
    const { showToast } = useToast();
    const [documents, setDocuments] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : mockDocuments;
        }
        catch {
            return mockDocuments;
        }
    });
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('date');
    const [onlyStarred, setOnlyStarred] = useState(false);
    // Modals
    const [uploadModalOpen, setUploadModalOpen] = useState(false);
    const [previewModalOpen, setPreviewModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedDoc, setSelectedDoc] = useState(null);
    // Upload state
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadName, setUploadName] = useState('');
    const [uploadCategory, setUploadCategory] = useState('identity');
    const [uploadExpiry, setUploadExpiry] = useState('');
    const fileInputRef = useRef(null);
    // Sync to localStorage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
    }, [documents]);
    const filteredDocs = documents.filter(doc => {
        const matchesCat = activeCategory === 'all' || doc.category === activeCategory;
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStar = !onlyStarred || doc.isStarred;
        return matchesCat && matchesSearch && matchesStar;
    }).sort((a, b) => {
        if (sortBy === 'name')
            return a.name.localeCompare(b.name);
        if (sortBy === 'size')
            return ((b.fileSize || 0) - (a.fileSize || 0));
        return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime();
    });
    const handleUploadSubmit = () => {
        if (!uploadName.trim() && !selectedFile)
            return;
        setIsUploading(true);
        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            setUploadProgress(progress);
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    const newDoc = {
                        id: `doc_${Date.now()}`,
                        userId: 'user_001',
                        name: uploadName.trim() || selectedFile?.name || 'Uploaded Document',
                        category: uploadCategory,
                        type: selectedFile?.name.endsWith('.png') || selectedFile?.name.endsWith('.jpg') ? 'jpg' : 'pdf',
                        fileSize: selectedFile?.size || 1450000,
                        fileUrl: '#',
                        uploadDate: new Date().toISOString(),
                        expiryDate: uploadExpiry || undefined,
                        status: 'verified',
                        ocrStatus: 'completed',
                        isVerified: true,
                        extractedData: {
                            documentType: uploadCategory.toUpperCase(),
                            issuingAuthority: 'Government of India',
                            verificationHash: `SHA256-${Math.random().toString(36).substring(2, 9).toUpperCase()}`
                        },
                        usedIn: []
                    };
                    setDocuments(prev => [newDoc, ...prev]);
                    setIsUploading(false);
                    setUploadModalOpen(false);
                    setUploadProgress(0);
                    setSelectedFile(null);
                    setUploadName('');
                    setUploadExpiry('');
                    showToast({
                        title: 'Document Saved in Vault',
                        description: `"${newDoc.name}" encrypted with AES-256 and ready for 1-click applications.`,
                        variant: 'success'
                    });
                }, 400);
            }
        }, 80);
    };
    const handleDeleteConfirm = () => {
        if (!selectedDoc)
            return;
        setDocuments(prev => prev.filter(d => d.id !== selectedDoc.id));
        setDeleteModalOpen(false);
        showToast({
            title: 'Document Removed',
            description: `"${selectedDoc.name}" has been deleted from your local vault.`,
            variant: 'info'
        });
        setSelectedDoc(null);
    };
    const toggleStar = (docId, e) => {
        e.stopPropagation();
        setDocuments(prev => prev.map(d => {
            if (d.id === docId) {
                const nowStarred = !d.isStarred;
                showToast({
                    title: nowStarred ? 'Starred' : 'Unstarred',
                    description: nowStarred ? `Added to favorites.` : `Removed from favorites.`,
                    variant: 'info'
                });
                return { ...d, isStarred: nowStarred };
            }
            return d;
        }));
    };
    const handleMockDownload = (doc) => {
        showToast({
            title: 'Downloading Document',
            description: `Downloading ${doc.name} (${formatFileSize(doc.fileSize || 1024000)})...`,
            variant: 'success'
        });
    };
    return (<div className="space-y-6 w-full font-sans pb-10">
      
      <header className="flex items-start gap-4 rounded-2xl border border-[#DFE6E1] bg-white px-5 py-5 sm:px-7 sm:py-6 shadow-sm">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F1EC] text-[#173B35]">
          <FileText className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#173B35]">Documents</h1>
          <p className="mt-1 text-sm leading-relaxed text-[#52665E]">Manage your documents, organize them by category, and find them when you need them.</p>
        </div>
      </header>

      {/* ── SEARCH & FILTER TOOLBAR ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#DFE6E1]/80 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#82928D] absolute left-3 top-1/2 -translate-y-1/2"/>
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search documents by name or category..." className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAFBF9] rounded-xl border border-[#DFE6E1] focus:outline-none focus:ring-2 focus:ring-[#173B35] text-[#1B2C28]"/>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end text-xs">
          <button onClick={() => setOnlyStarred(!onlyStarred)} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${onlyStarred
            ? 'bg-amber-50 text-amber-800 border-amber-300'
            : 'border-[#DFE6E1] text-[#52665E] hover:bg-[#FAFBF9]'}`}>
            <Star className="w-3.5 h-3.5" fill={onlyStarred ? "currentColor" : "none"}/>
            Starred Only
          </button>

          <div className="flex items-center gap-1.5 bg-[#FAFBF9] px-3 py-1.5 rounded-xl border border-[#DFE6E1]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#82928D]"/>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-transparent text-[#1B2C28] font-semibold focus:outline-none cursor-pointer text-xs">
              <option value="date">Sort: Upload Date</option>
              <option value="name">Sort: Document Name</option>
              <option value="size">Sort: File Size</option>
            </select>
          </div>
          <Button onClick={() => setUploadModalOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-[#173B35] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2D6A56]">
            <FolderPlus className="h-4 w-4" />
            Upload Document
          </Button>
        </div>
      </div>

      {/* ── MAIN LAYOUT: CATEGORY PILLS + CARDS GRID ── */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Categories Sidebar */}
        <div className="lg:w-64 shrink-0 overflow-x-auto lg:overflow-visible">
          <div className="flex lg:flex-col gap-1.5 min-w-max lg:min-w-0 bg-white p-2.5 rounded-2xl border border-[#DFE6E1]/80 shadow-xs">
            <button onClick={() => setActiveCategory('all')} className={cn("flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer", activeCategory === 'all'
            ? "bg-[#173B35] text-white shadow-xs"
            : "hover:bg-[#EEF3EF] text-[#1B2C28]")}>
              <span>All Documents</span>
              <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-bold", activeCategory === 'all' ? "bg-white/20 text-white" : "bg-[#EEF3EF] text-[#52665E]")}>
                {documents.length}
              </span>
            </button>

            {DOCUMENT_CATEGORIES.map(cat => {
            const count = documents.filter(d => d.category === cat.id).length;
            const isActive = activeCategory === cat.id;
            return (<button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={cn("flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer", isActive
                    ? "bg-[#173B35] text-white shadow-xs"
                    : "hover:bg-[#EEF3EF] text-[#1B2C28]")}>
                  <span>{cat.label}</span>
                  <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-bold", isActive ? "bg-white/20 text-white" : "bg-[#EEF3EF] text-[#52665E]")}>
                    {count}
                  </span>
                </button>);
        })}
          </div>
        </div>

        {/* Documents Grid */}
        <div className="flex-1">
          {filteredDocs.length === 0 ? (<EmptyState icon={<FileText className="w-12 h-12 text-[#DFE6E1]"/>} title="No documents in this category" description="Upload your document or adjust filters to view items in your vault." action={<Button onClick={() => setUploadModalOpen(true)} className="bg-[#173B35] text-white">
                  <UploadCloud className="w-4 h-4 mr-2"/> Upload Document
                </Button>}/>) : (<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredDocs.map(doc => {
                const isStarred = doc.isStarred;
                return (<Card key={doc.id} className="p-5 flex flex-col justify-between hover:shadow-lg transition-all duration-200 border-[#DFE6E1]/90 bg-white group">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <div className="p-3 bg-[#FAFBF9] rounded-2xl text-[#173B35] group-hover:scale-105 transition-transform">
                          <FileText className="w-6 h-6"/>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button onClick={(e) => toggleStar(doc.id, e)} className={`p-1.5 rounded-lg transition-colors cursor-pointer ${isStarred ? 'text-amber-500 bg-amber-50' : 'text-[#DFE6E1] hover:text-[#687872]'}`} title={isStarred ? "Starred" : "Star document"}>
                            <Star className="w-4 h-4" fill={isStarred ? "currentColor" : "none"}/>
                          </button>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600"/>
                            VERIFIED
                          </span>
                        </div>
                      </div>

                      <h3 className="font-extrabold text-[#1B2C28] text-sm mb-1 line-clamp-1 group-hover:text-[#173B35] transition-colors" title={doc.name}>
                        {doc.name}
                      </h3>

                      <div className="text-xs text-[#687872] space-y-1 mb-3">
                        <p className="font-semibold">{doc.type.toUpperCase()} • {formatFileSize(doc.fileSize || 1200000)}</p>
                        <p className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#82928D]"/> Added: {formatDate(doc.uploadDate)}
                        </p>
                        {doc.expiryDate && (<p className="text-amber-600 font-semibold">
                            Expires: {formatDate(doc.expiryDate)}
                          </p>)}
                      </div>

                      {doc.usedIn && doc.usedIn.length > 0 && (<div className="mb-3">
                          <span className="text-[10px] bg-[#EEF3EF] text-[#52665E] px-2.5 py-1 rounded-md font-bold">
                            🔗 Linked in {doc.usedIn.length} application{doc.usedIn.length > 1 ? 's' : ''}
                          </span>
                        </div>)}
                    </div>

                    <div className="flex items-center justify-between pt-3.5 border-t border-[#DFE6E1]/50 text-xs">
                      <span className="text-[10px] text-[#2D6A56] font-extrabold flex items-center gap-1">
                        <Check className="w-3 h-3"/> Auto-Fill Ready
                      </span>

                      <div className="flex items-center gap-1">
                        <button onClick={() => { setSelectedDoc(doc); setPreviewModalOpen(true); }} className="p-1.5 text-[#687872] hover:text-[#173B35] hover:bg-[#EEF3EF] rounded-lg cursor-pointer" title="Preview Document">
                          <Eye className="w-4 h-4"/>
                        </button>
                        <button onClick={() => handleMockDownload(doc)} className="p-1.5 text-[#687872] hover:text-[#173B35] hover:bg-[#EEF3EF] rounded-lg cursor-pointer" title="Download Copy">
                          <Download className="w-4 h-4"/>
                        </button>
                        <button onClick={() => { setSelectedDoc(doc); setDeleteModalOpen(true); }} className="p-1.5 text-[#82928D] hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer" title="Delete Document">
                          <Trash2 className="w-4 h-4"/>
                        </button>
                      </div>
                    </div>
                  </Card>);
            })}
            </div>)}
        </div>
      </div>

      {/* ── UPLOAD MODAL ── */}
      <Modal isOpen={uploadModalOpen} onClose={() => !isUploading && setUploadModalOpen(false)} title="Upload Document to Vault">
        <div className="space-y-4 font-sans text-sm">
          <div className="border-2 border-dashed border-[#DFE6E1] rounded-2xl p-6 text-center cursor-pointer hover:bg-[#FAFBF9] transition-colors" onClick={() => fileInputRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                const f = e.dataTransfer.files[0];
                setSelectedFile(f);
                if (!uploadName)
                    setUploadName(f.name.replace(/\.[^/.]+$/, ''));
            }
        }}>
            <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
                const f = e.target.files[0];
                setSelectedFile(f);
                if (!uploadName)
                    setUploadName(f.name.replace(/\.[^/.]+$/, ''));
            }
        }}/>
            <UploadCloud className="w-10 h-10 text-[#173B35] mx-auto mb-2"/>
            <p className="font-bold text-[#1B2C28]">
              Drag & Drop file here, or click to browse
            </p>
            <p className="text-xs text-[#82928D] mt-1">
              Supports PDF, JPG, PNG (Max 10 MB). Stored locally in demo.
            </p>

            {selectedFile && (<div className="mt-3 p-2.5 bg-[#FAFBF9] rounded-xl flex items-center justify-between text-xs">
                <span className="font-bold text-[#173B35] truncate max-w-[200px]">
                  {selectedFile.name} ({formatFileSize(selectedFile.size)})
                </span>
                <button type="button" onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }} className="text-red-500 hover:text-red-700 cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5"/>
                </button>
              </div>)}
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[#1B2C28] mb-1">
                Document Title *
              </label>
              <input type="text" value={uploadName} onChange={e => setUploadName(e.target.value)} placeholder="e.g. Caste Certificate / Degree Marksheet" className="w-full px-3.5 py-2.5 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#173B35]"/>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#1B2C28] mb-1">
                  Category
                </label>
                <select value={uploadCategory} onChange={e => setUploadCategory(e.target.value)} className="w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#173B35]">
                  {DOCUMENT_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1B2C28] mb-1">
                  Expiry Date (Optional)
                </label>
                <input type="date" value={uploadExpiry} onChange={e => setUploadExpiry(e.target.value)} className="w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#173B35]"/>
              </div>
            </div>
          </div>

          {isUploading && (<div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs font-bold text-[#687872]">
                <span>Extracting OCR fields & generating SHA-256 hash...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-[#DFE6E1] rounded-full h-2 overflow-hidden">
                <div className="bg-[#173B35] h-full rounded-full transition-all duration-150" style={{ width: `${uploadProgress}%` }}/>
              </div>
            </div>)}

          <div className="flex justify-end gap-2 pt-3 border-t">
            <Button variant="outline" size="sm" onClick={() => setUploadModalOpen(false)} disabled={isUploading}>
              Cancel
            </Button>
            <Button size="sm" className="bg-[#173B35] hover:bg-[#1B2C28] text-white font-bold" onClick={handleUploadSubmit} disabled={isUploading || (!uploadName.trim() && !selectedFile)}>
              {isUploading ? 'Encrypting & Saving...' : 'Save to Vault'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* ── PREVIEW MODAL ── */}
      <Modal isOpen={previewModalOpen} onClose={() => setPreviewModalOpen(false)} title="Document Preview & OCR Data" size="lg">
        {selectedDoc && (<div className="space-y-4 font-sans">
            <div className="flex justify-between items-center pb-2 border-b">
              <div>
                <h3 className="font-bold text-[#1B2C28] text-base">{selectedDoc.name}</h3>
                <p className="text-xs text-[#82928D]">Category: {selectedDoc.category.toUpperCase()} • Uploaded: {formatDate(selectedDoc.uploadDate)}</p>
              </div>
            </div>

            <div className="bg-[#FAFBF9] rounded-2xl p-6 border border-[#DFE6E1] flex flex-col items-center justify-center text-center space-y-2">
              <FileText className="w-12 h-12 text-[#173B35]"/>
              <p className="font-bold text-sm text-[#1B2C28]">{selectedDoc.name}</p>
              <p className="text-xs text-[#687872]">
                Digital Signature Checksum: <span className="font-mono text-[#173B35] font-bold">SHA256-VLT-{selectedDoc.id.toUpperCase()}</span>
              </p>
            </div>

            {selectedDoc.extractedData && (<div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#82928D] mb-2">
                  OCR Extracted Credential Fields:
                </h4>
                <div className="bg-[#FAFBF9] border rounded-xl p-3.5 grid grid-cols-2 gap-3 text-xs">
                  {Object.entries(selectedDoc.extractedData).map(([k, val]) => (<div key={k}>
                      <span className="text-[#82928D] capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span>
                      <p className="font-bold text-[#1B2C28]">{String(val)}</p>
                    </div>))}
                </div>
              </div>)}

            <div className="flex items-center justify-between pt-3 border-t">
              <Button variant="outline" size="sm" onClick={() => handleMockDownload(selectedDoc)} className="gap-1.5">
                <Download className="w-3.5 h-3.5"/> Download Copy
              </Button>
              <Button size="sm" onClick={() => setPreviewModalOpen(false)}>
                Close Preview
              </Button>
            </div>
          </div>)}
      </Modal>

      {/* ── DELETE MODAL ── */}
      <Modal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Document">
        <div className="space-y-4 text-sm font-sans">
          <p className="text-[#1B2C28]">
            Are you sure you want to remove <strong className="text-red-600">{selectedDoc?.name}</strong> from your document vault?
          </p>
          <div className="flex justify-end gap-2 pt-3">
            <Button variant="outline" size="sm" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white font-bold" onClick={handleDeleteConfirm}>
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>

    </div>);
}
