import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Bookmark, SlidersHorizontal, ArrowUpDown, BookOpen, ExternalLink, MapPin } from 'lucide-react';
import { getJobs } from '@/services/jobs';
import { useSaved } from '@/context/SavedContext';
import { Button, Card, DeadlineBadge, SearchBar, EmptyState, Modal } from '@/components/ui';
const QUICK_JOB_PILLS = [
    { id: 'all', label: 'All notices' },
    { id: 'top_match', label: 'Recommended' },
    { id: 'central_govt', label: 'Central Govt', match: /central|ministry|ssc|upsc|national career/i },
    { id: 'banking', label: 'Banking', match: /bank|ibps|rbi|sbi/i },
    { id: 'railways', label: 'Railways', match: /railway|rrb/i },
    { id: 'engineering', label: 'Engineering & Science', match: /engineer|scientist|technical|isro|drdo|nic/i },
    { id: 'state_govt', label: 'State PSC', match: /state|psc/i },
];
export default function JobsPage() {
    const { isJobSaved, toggleSaveJob } = useSaved();
    const [jobs, setJobs] = useState([]);
    const [catalogueState, setCatalogueState] = useState({ loading: true, error: '' });
    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPill, setSelectedPill] = useState('all');
    const [selectedQualification, setSelectedQualification] = useState('all');
    const [selectedLocation, setSelectedLocation] = useState('all');
    const [sortBy, setSortBy] = useState('vacancies');
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    // Quick Syllabus & Exam pattern modal
    const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);
    const [selectedJobForModal, setSelectedJobForModal] = useState(null);
    useEffect(() => {
        let active = true;
        getJobs()
            .then((items) => { if (active) setJobs(items); })
            .catch((error) => { if (active) setCatalogueState({ loading: false, error: error.message }); })
            .finally(() => { if (active) setCatalogueState((state) => ({ ...state, loading: false })); });
        return () => { active = false; };
    }, []);
    const filteredJobs = useMemo(() => {
        return jobs.filter(job => {
            // Search
            const query = searchQuery.toLowerCase();
            const searchableText = [job.title, job.organization, job.department, job.location, ...(job.tags || [])]
                .filter(Boolean).join(' ').toLowerCase();
            const matchesSearch = !query || searchableText.includes(query);
            // Tab logic
            if (activeTab === 'saved') {
                if (!isJobSaved(job.id))
                    return false;
            }
            else if (activeTab === 'recommended') {
                if ((job.matchPercentage || 0) < 85)
                    return false;
            }
            // Quick Pill
            let matchesPill = true;
            if (selectedPill === 'top_match') {
                matchesPill = (job.matchPercentage || 0) >= 90;
            }
            else if (selectedPill !== 'all') {
                const selectedFilter = QUICK_JOB_PILLS.find((pill) => pill.id === selectedPill);
                const searchableJob = [job.title, job.organization, job.department, job.location, ...(job.tags || [])]
                    .filter(Boolean).join(' ');
                matchesPill = selectedFilter?.match ? selectedFilter.match.test(searchableJob) : false;
            }
            // Advanced filters
            const matchesQual = selectedQualification === 'all' ||
                job.qualification.some(q => q.toLowerCase().includes(selectedQualification.toLowerCase()));
            const matchesLoc = selectedLocation === 'all' || job.location.toLowerCase().includes(selectedLocation.toLowerCase());
            return matchesSearch && matchesPill && matchesQual && matchesLoc;
        }).sort((a, b) => {
            if (sortBy === 'vacancies') {
                const getVac = (v) => typeof v === 'number' ? v : parseInt(String(v).replace(/\D/g, '')) || 0;
                return getVac(b.vacancies) - getVac(a.vacancies);
            }
            if (sortBy === 'match') {
                return (b.matchPercentage || 0) - (a.matchPercentage || 0);
            }
            if (sortBy === 'name_asc') {
                return a.title.localeCompare(b.title);
            }
            if (sortBy === 'name_desc') {
                return b.title.localeCompare(a.title);
            }
            if (sortBy === 'deadline') {
                if (!a.applicationDeadline)
                    return 1;
                if (!b.applicationDeadline)
                    return -1;
                return new Date(a.applicationDeadline).getTime() - new Date(b.applicationDeadline).getTime();
            }
            return 0;
        });
    }, [jobs, searchQuery, activeTab, selectedPill, selectedQualification, selectedLocation, isJobSaved, sortBy]);
    const openSyllabus = (job) => {
        setSelectedJobForModal(job);
        setSyllabusModalOpen(true);
    };
    const resetAllFilters = () => {
        setActiveTab('all');
        setSelectedPill('all');
        setSelectedQualification('all');
        setSelectedLocation('all');
        setSearchQuery('');
        setSortBy('vacancies');
    };
    return (<div className="space-y-4 w-full font-sans pb-10 sm:space-y-5">
      {catalogueState.loading && <p className="text-sm text-[#687872]">Loading jobs from the catalogue…</p>}
      {catalogueState.error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">Could not load jobs: {catalogueState.error}. Start the API and seed the catalogue, then reload.</p>}
      
      <section className="rounded-2xl border border-[#DFE6E1] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <span className="inline-flex rounded-full bg-[#E8F1EC] px-2.5 py-1 text-[11px] font-semibold text-[#315B4D]">Public-sector opportunities</span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1B2C28] sm:text-3xl">Government Jobs & Recruitment</h1>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[#5B6E67]">Browse job notices in the current catalogue. Check the official recruitment notice for final eligibility, dates, and application details.</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <div className="min-w-24 rounded-xl bg-[#F3F8F5] px-3 py-2 text-center">
              <span className="block text-lg font-bold text-[#173B35]">{jobs.length}</span>
              <span className="text-[10px] font-medium text-[#5B6E67]">Listings</span>
            </div>
            <div className="min-w-24 rounded-xl bg-[#F3F8F5] px-3 py-2 text-center">
              <span className="block text-lg font-bold text-[#173B35]">{jobs.filter((job) => isJobSaved(job.id)).length}</span>
              <span className="text-[10px] font-medium text-[#5B6E67]">Saved</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-[#EDF1EE] pt-4 sm:flex-row sm:items-center">
          <div className="w-full sm:max-w-xl">
            <SearchBar placeholder="Search by role, department, location…" onChange={(value) => setSearchQuery(value)} />
          </div>
          <div className="flex min-w-0 items-center gap-2 overflow-x-auto pb-1 sm:ml-auto">
            {QUICK_JOB_PILLS.map((pill) => {
              const isSelected = selectedPill === pill.id;
              return <button key={pill.id} onClick={() => setSelectedPill(pill.id)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${isSelected ? 'bg-[#173B35] text-white' : 'border border-[#DFE6E1] bg-white text-[#52635C] hover:bg-[#F3F8F5]'}`}>
                {pill.label}
              </button>;
            })}
          </div>
        </div>
      </section>

      {/* ── TOOLBAR: TABS, SEARCH, SORT ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#DFE6E1]/80 shadow-xs">
        
        {/* Tabs */}
        <div className="flex items-center gap-2 border-b md:border-b-0 pb-2 md:pb-0 border-[#DFE6E1]">
          <button onClick={() => {
            setActiveTab('all');
            setSelectedPill('all');
        }} className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === 'all'
            ? 'bg-[#FAFBF9] text-[#173B35] border border-[#DFE6E1]'
            : 'text-[#687872] hover:text-[#1B2C28]'}`}>
            Explore All Vacancies ({jobs.length})
          </button>
          <button onClick={() => setActiveTab('recommended')} className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === 'recommended'
            ? 'bg-[#FAFBF9] text-[#173B35] border border-[#DFE6E1]'
            : 'text-[#687872] hover:text-[#1B2C28]'}`}>
            Top Matches for Me
          </button>
          <button onClick={() => setActiveTab('saved')} className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === 'saved'
            ? 'bg-[#FAFBF9] text-[#173B35] border border-[#DFE6E1]'
            : 'text-[#687872] hover:text-[#1B2C28]'}`}>
            Bookmarked
          </button>
        </div>

        {/* Search, Sort & Advanced Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 bg-[#FAFBF9] px-2.5 py-1.5 rounded-xl border border-[#DFE6E1] text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#82928D]"/>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-transparent text-[#1B2C28] font-semibold focus:outline-none cursor-pointer text-xs">
              <option value="name_asc">Sort: Alphabetical (A to Z)</option>
              <option value="name_desc">Sort: Alphabetical (Z to A)</option>
              <option value="vacancies">Sort: High Vacancies</option>
              <option value="match">Sort: Top Match %</option>
              <option value="deadline">Sort: Deadline Soon</option>
            </select>
          </div>

          <button onClick={() => setShowAdvancedFilters(!showAdvancedFilters)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${showAdvancedFilters || selectedQualification !== 'all' || selectedLocation !== 'all'
            ? 'bg-[#FAFBF9] text-[#173B35] border-[#DFE6E1]'
            : 'border-[#DFE6E1] text-[#52665E] hover:bg-[#FAFBF9]'}`}>
            <SlidersHorizontal className="w-3.5 h-3.5"/>
            <span>Filters {(selectedQualification !== 'all' || selectedLocation !== 'all') ? '• Active' : ''}</span>
          </button>
        </div>
      </div>

      {/* ── EXPANDABLE ADVANCED FILTER DRAWER ── */}
      {showAdvancedFilters && (<div className="bg-[#FAFBF9] border border-[#DFE6E1] p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in fade-in duration-150">
          <div>
            <label className="text-xs font-bold text-[#1B2C28] block mb-1">
              Minimum Qualification
            </label>
            <select value={selectedQualification} onChange={e => setSelectedQualification(e.target.value)} className="w-full p-2 rounded-xl text-xs bg-white border border-[#DFE6E1] text-[#1B2C28]">
              <option value="all">All Qualifications</option>
              <option value="10th">10th Pass</option>
              <option value="12th">12th Pass</option>
              <option value="Graduate">Graduation (Any Stream)</option>
              <option value="MCA">Post Graduate / MCA / B.Tech</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-[#1B2C28] block mb-1">
              Posting Location
            </label>
            <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)} className="w-full p-2 rounded-xl text-xs bg-white border border-[#DFE6E1] text-[#1B2C28]">
              <option value="all">All Locations</option>
              <option value="All India">All India / Pan India</option>
              <option value="Delhi">Delhi NCR</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
            </select>
          </div>

          <div className="flex items-end">
            <Button variant="outline" size="sm" onClick={resetAllFilters} className="w-full text-xs h-9">
              Reset Filters
            </Button>
          </div>
        </div>)}

      {/* Showing count indicator */}
      <div className="flex items-center justify-between text-xs text-[#687872] px-1">
        <p>
          Showing <strong className="text-[#1B2C28]">{filteredJobs.length}</strong> of <strong>{jobs.length}</strong> public sector vacancies across India
          {selectedPill !== 'all' && <span> • Sector: <strong>{selectedPill}</strong></span>}
        </p>

        {(selectedPill !== 'all' || searchQuery || selectedQualification !== 'all' || selectedLocation !== 'all') && (<button onClick={resetAllFilters} className="text-[#173B35] font-bold hover:underline cursor-pointer">
            Clear Filters & Show All {jobs.length} Vacancies
          </button>)}
      </div>

      {/* ── JOBS CARDS LIST ── */}
      {filteredJobs.length === 0 ? (<EmptyState icon={<Briefcase className="w-12 h-12 text-[#DFE6E1]"/>} title="No vacancies match your criteria" description={`Try broadening your search or sector filters to explore all ${jobs.length} national and state government opportunities.`} action={<Button onClick={resetAllFilters} className="bg-[#173B35] text-white">
              Show All {jobs.length} Vacancies
            </Button>}/>) : (<div className="space-y-4">
          {filteredJobs.map((job) => {
                const saved = isJobSaved(job.id);
                return (
                  <Card key={job.id} className="group rounded-xl border-[#DFE6E1] p-4 shadow-sm transition hover:border-[#B8C9C0] hover:shadow-md sm:p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="rounded-md bg-[#D9EDE6] px-2 py-1 text-[10px] font-semibold text-[#315B4D]">{job.level || 'Recruitment notice'}</span>
                        <span className="truncate text-[11px] font-medium text-[#6C7C75]">{job.organization}</span>
                        {job.department && <span className="hidden truncate text-[11px] text-[#82928D] sm:inline">· {job.department}</span>}
                      </div>
                      {job.applicationDeadline && <DeadlineBadge date={job.applicationDeadline} />}
                    </div>

                    <h3 className="mt-2 text-base font-bold leading-snug text-[#1B2C28] group-hover:text-[#235344] sm:text-lg">
                      <Link to={`/dashboard/jobs/${job.id}`}>{job.title}</Link>
                    </h3>
                    {job.department && <p className="mt-1 text-xs text-[#687872]">{job.department}</p>}

                    <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-[#E8EFEA] p-3 sm:grid-cols-4">
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-wide text-[#687872]">Vacancies</p>
                        <p className="mt-0.5 text-xs font-semibold text-[#1B2C28]">{job.vacancies || 'See official notice'}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-wide text-[#687872]">Qualification</p>
                        <p className="mt-0.5 line-clamp-1 text-xs font-medium text-[#1B2C28]">{job.qualification?.join(', ') || 'See official notice'}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-wide text-[#687872]">Pay scale</p>
                        <p className="mt-0.5 line-clamp-1 text-xs font-medium text-[#1B2C28]">{job.payScale || 'See official notice'}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-wide text-[#687872]">Posting region</p>
                        <p className="mt-0.5 flex items-center gap-1 line-clamp-1 text-xs font-medium text-[#1B2C28]"><MapPin className="h-3 w-3 shrink-0 text-[#6C7C75]" />{job.location || 'See official notice'}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFE6E1] pt-3">
                      <button type="button" onClick={() => toggleSaveJob(job.id, job.title)} aria-label={saved ? 'Remove saved job' : 'Save job'} className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition ${saved ? 'bg-[#FDF3DF] text-[#76511B]' : 'text-[#52635C] hover:bg-[#F3F8F5]'}`}>
                        <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved' : 'Save notice'}
                      </button>
                      <div className="flex flex-wrap items-center gap-2">
                        {job.official_url && <a href={job.official_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#315B4D] hover:bg-[#F3F8F5]">Official portal <ExternalLink className="h-3 w-3" /></a>}
                        <Button asChild size="sm" className="rounded-lg bg-[#173B35] px-3.5 text-xs font-semibold text-white hover:bg-[#2D5A50]">
                          <Link to={`/dashboard/jobs/${job.id}`}>View details</Link>
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
            })}
        </div>)}

      {/* ── QUICK SYLLABUS & EXAM PATTERN MODAL ── */}
      <Modal isOpen={syllabusModalOpen} onClose={() => setSyllabusModalOpen(false)} title="Exam Pattern & Syllabus Breakdown" size="lg">
        {selectedJobForModal && (<div className="space-y-4 font-sans text-xs">
            <div className="p-4 bg-[#FAFBF9] rounded-xl border border-[#DFE6E1]">
              <span className="text-[10px] font-bold text-[#82928D] uppercase tracking-wider">
                {selectedJobForModal.organization}
              </span>
              <h4 className="font-bold text-base text-[#1B2C28] mt-0.5">
                {selectedJobForModal.title}
              </h4>
              <p className="text-[#687872] mt-1">
                Pay Scale: <strong className="text-[#235344]">{selectedJobForModal.payScale}</strong> • Vacancies: <strong>{(typeof selectedJobForModal.vacancies === 'number' ? selectedJobForModal.vacancies.toLocaleString('en-IN') : selectedJobForModal.vacancies)}</strong>
              </p>
            </div>

            <div className="space-y-2">
              <h5 className="font-bold uppercase tracking-wider text-[#82928D] text-[11px]">
                Exam Pattern (Computer-Based Test / Tier 1):
              </h5>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-white border rounded-lg">
                  <p className="font-bold text-[#1B2C28]">General Intelligence & Reasoning</p>
                  <p className="text-[#687872] text-[11px]">25 Questions • 50 Marks</p>
                </div>
                <div className="p-2.5 bg-white border rounded-lg">
                  <p className="font-bold text-[#1B2C28]">General Awareness & GK</p>
                  <p className="text-[#687872] text-[11px]">25 Questions • 50 Marks</p>
                </div>
                <div className="p-2.5 bg-white border rounded-lg">
                  <p className="font-bold text-[#1B2C28]">Quantitative Aptitude</p>
                  <p className="text-[#687872] text-[11px]">25 Questions • 50 Marks</p>
                </div>
                <div className="p-2.5 bg-white border rounded-lg">
                  <p className="font-bold text-[#1B2C28]">English Comprehension</p>
                  <p className="text-[#687872] text-[11px]">25 Questions • 50 Marks</p>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-bold uppercase tracking-wider text-[#82928D] text-[11px] mb-1.5">
                Targeted Profile Skills:
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {selectedJobForModal.tags?.map((t) => (<span key={t} className="px-2.5 py-1 bg-[#FAFBF9] text-[#173B35] rounded-lg font-semibold text-[11px]">
                    ✓ {t}
                  </span>))}
              </div>
            </div>

            <div className="pt-3 border-t flex items-center justify-between">
              <Button variant="outline" size="sm" onClick={() => setSyllabusModalOpen(false)}>
                Close
              </Button>
              <Button size="sm" asChild className="bg-[#173B35] text-white font-bold">
                <Link to={`/dashboard/jobs/${selectedJobForModal.id}`}>
                  Go to Job Application Portal →
                </Link>
              </Button>
            </div>
          </div>)}
      </Modal>

    </div>);
}
