
import React, { useState, useMemo } from 'react';
import { 
  CheckCircle, 
  RefreshCw, 
  Package, 
  Search, 
  AlertCircle,
  Clock,
  User,
  Bot
} from 'lucide-react';
import { ReturnRequest, RequestStatus } from './types';
import { INITIAL_REQUESTS, BRAND_COLORS } from './constants';

const App: React.FC = () => {
  const [requests, setRequests] = useState<ReturnRequest[]>(INITIAL_REQUESTS);
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending');
  const [selectedRequest, setSelectedRequest] = useState<ReturnRequest | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [showReattemptModal, setShowReattemptModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAcceptCancel = (id: string) => {
    if (confirm('Apni ki sure ei parcel ti Cancel (Return) hisebe accept korben?')) {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      const dateString = now.toISOString().split('T')[0];

      const updatedRequests = requests.map(req => 
        req.id === id ? { 
          ...req, 
          status: 'cancelled' as RequestStatus, 
          note: 'Return Request Accepted Manually',
          actionBy: 'merchant' as const,
          actionTime: `${dateString} ${timeString}`
        } : req
      );
      setRequests(updatedRequests);
      setSelectedRequest(null);
    }
  };

  const openReattemptModal = (request: ReturnRequest) => {
    setSelectedRequest(request);
    setNoteInput('');
    setShowReattemptModal(true);
  };

  const submitReattempt = () => {
    if (!noteInput.trim()) {
      alert('Doya kore ekta note likhun.');
      return;
    }
    
    if (!selectedRequest) return;

    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const dateString = now.toISOString().split('T')[0];
    
    const updatedRequests = requests.map(req => 
      req.id === selectedRequest.id 
        ? { 
            ...req, 
            status: 'reattempt' as RequestStatus, 
            note: noteInput,
            actionBy: 'merchant' as const,
            actionTime: `${dateString} ${timeString}`
          } 
        : req
    );
    
    setRequests(updatedRequests);
    setShowReattemptModal(false);
    setSelectedRequest(null);
    // Optionally switch to history tab to show the action taken
    // setActiveTab('history'); 
  };

  const filteredRequests = useMemo(() => {
    return requests.filter(req => {
      const matchesTab = activeTab === 'pending' 
        ? req.status === 'pending' 
        : (req.status === 'cancelled' || req.status === 'reattempt');
      
      const matchesSearch = 
        req.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
        req.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.phone.includes(searchTerm);

      return matchesTab && matchesSearch;
    });
  }, [requests, activeTab, searchTerm]);

  const pendingCount = requests.filter(r => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Header Area */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 sm:h-20 gap-3 sm:gap-0">
            <div className="flex items-center justify-between sm:justify-start gap-3 w-full sm:w-auto">
              <div className="flex items-center gap-3">
                <div 
                  className="p-2 rounded-lg" 
                  style={{ backgroundColor: `${BRAND_COLORS.darkBlue}10` }}
                >
                  <Package className="h-6 w-6" style={{ color: BRAND_COLORS.darkBlue }} />
                </div>
                <h1 className="text-xl font-bold" style={{ color: BRAND_COLORS.darkBlue }}>
                  Return Approval
                </h1>
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="flex gap-6 mt-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
            <button
              onClick={() => setActiveTab('pending')}
              className={`pb-3 px-1 text-sm font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === 'pending'
                  ? `text-gray-900 border-b-2`
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
              style={activeTab === 'pending' ? { borderBottomColor: BRAND_COLORS.darkBlue, color: BRAND_COLORS.darkBlue } : {}}
            >
              Pending Requests 
              <span 
                className={`ml-2 px-2 py-0.5 rounded-full text-xs transition-colors ${
                  activeTab === 'pending' ? `text-white` : 'bg-gray-100 text-gray-500'
                }`}
                style={activeTab === 'pending' ? { backgroundColor: BRAND_COLORS.orange } : {}}
              >
                {pendingCount}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-3 px-1 text-sm font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === 'history'
                  ? `border-b-2`
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
              style={activeTab === 'history' ? { borderBottomColor: BRAND_COLORS.darkBlue, color: BRAND_COLORS.darkBlue } : {}}
            >
              Action History
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Info Banner for Auto Return Policy */}
        {activeTab === 'pending' && (
          <div className="mb-6 bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col sm:flex-row items-start gap-3">
            <Clock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-blue-800">Auto Return Policy</h4>
              <p className="text-sm text-blue-700 mt-1 leading-relaxed">
                If no action is taken on a request, it will automatically be marked as <strong>"Return Accepted"</strong> by <strong>07:00 AM</strong> the next day.
              </p>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative rounded-xl shadow-sm w-full sm:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="bg-white block w-full pl-10 sm:text-sm border-gray-200 rounded-xl py-3 border transition-all shadow-sm outline-none"
              style={{ 
                caretColor: BRAND_COLORS.darkBlue,
              }}
              onFocus={(e) => {
                e.currentTarget.style.boxShadow = `0 0 0 2px ${BRAND_COLORS.darkBlue}20`;
                e.currentTarget.style.borderColor = BRAND_COLORS.darkBlue;
              }}
              onBlur={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}
              placeholder="Search ID, Name or Phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Requests List */}
        <div className="space-y-5">
          {filteredRequests.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300 mx-auto max-w-lg">
              <div className="mx-auto h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center mb-3">
                <Package className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-base font-medium text-gray-900">No requests found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try adjusting your search or there are no pending requests.
              </p>
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div 
                key={req.id} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition hover:shadow-md"
              >
                <div className="p-4 sm:p-6">
                  {/* Status & Action By Header (Only for History) */}
                  {req.status !== 'pending' && req.actionBy && (
                    <div className="flex flex-wrap items-center justify-between mb-4 pb-3 border-b border-gray-100 gap-2">
                      <div className="flex items-center gap-2">
                        {req.actionBy === 'auto' ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-600">
                            <Bot className="w-3.5 h-3.5" />
                            By System (Auto)
                          </span>
                        ) : (
                          <span 
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                            style={{ backgroundColor: `${BRAND_COLORS.darkBlue}10`, color: BRAND_COLORS.darkBlue }}
                          >
                            <User className="w-3.5 h-3.5" />
                            By Merchant
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {req.actionTime}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="w-full sm:w-auto">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span 
                          className="text-sm font-bold px-2 py-0.5 rounded"
                          style={{ color: BRAND_COLORS.darkBlue, backgroundColor: `${BRAND_COLORS.darkBlue}08` }}
                        >
                          {req.id}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1 ml-auto sm:ml-0">
                           <Clock className="w-3.5 h-3.5" /> {req.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{req.customerName}</h3>
                      <p className="text-sm text-gray-500 mt-1">{req.address}</p>
                      <p className="text-sm text-gray-500">{req.phone}</p>
                    </div>
                    
                    <div className="w-full sm:w-auto flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 border-t sm:border-t-0 border-gray-50 pt-3 sm:pt-0 mt-2 sm:mt-0">
                      <p className="text-xl font-bold" style={{ color: BRAND_COLORS.darkBlue }}>{req.price}</p>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold whitespace-nowrap ${
                        req.status === 'pending' ? '' :
                        req.status === 'cancelled' ? 'bg-red-50 text-red-700' :
                        'bg-emerald-50 text-emerald-700'
                      }`}
                      style={req.status === 'pending' ? { backgroundColor: `${BRAND_COLORS.orange}15`, color: BRAND_COLORS.orange } : {}}>
                        {req.status === 'pending' ? 'Cancel Requested' :
                         req.status === 'cancelled' ? 'Returned' :
                         'Reattempted'}
                      </span>
                    </div>
                  </div>

                  {/* Minimalistic Reason Box */}
                  <div 
                    className="mt-5 p-4 rounded-xl border"
                    style={{ backgroundColor: `${BRAND_COLORS.orange}05`, borderColor: `${BRAND_COLORS.orange}15` }}
                  >
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: BRAND_COLORS.orange }} />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: BRAND_COLORS.orange }}>
                          Request from ({req.agent})
                        </p>
                        <p className="text-sm text-gray-800 leading-relaxed">{req.reason}</p>
                      </div>
                    </div>
                  </div>

                  {/* Merchant / System Note */}
                  {req.note && (
                    <div 
                      className="mt-4 pl-3 border-l-2"
                      style={{ borderLeftColor: req.actionBy === 'auto' ? '#9ca3af' : BRAND_COLORS.darkBlue }}
                    >
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold">
                        {req.actionBy === 'auto' ? 'System Note' : 'Merchant Note'}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">{req.note}</p>
                    </div>
                  )}

                  {/* Action Buttons - Only for Pending Status */}
                  {req.status === 'pending' && (
                    <div className="mt-6 flex flex-col sm:flex-row gap-3 pt-5 border-t border-gray-100">
                      <button
                        onClick={() => handleAcceptCancel(req.id)}
                        className="flex-1 w-full inline-flex justify-center items-center px-4 py-3 sm:py-2.5 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white hover:opacity-90 active:scale-[0.98] transition-all"
                        style={{ backgroundColor: BRAND_COLORS.darkBlue }}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Accept Cancel
                      </button>
                      <button
                        onClick={() => openReattemptModal(req)}
                        className="flex-1 w-full inline-flex justify-center items-center px-4 py-3 sm:py-2.5 border rounded-xl shadow-sm text-sm font-bold bg-white hover:bg-gray-50 active:scale-[0.98] transition-all"
                        style={{ color: BRAND_COLORS.darkBlue, borderColor: `${BRAND_COLORS.darkBlue}40` }}
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Request Reattempt
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Reattempt Modal */}
      {showReattemptModal && selectedRequest && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div 
              className="fixed inset-0 bg-gray-900 bg-opacity-30 transition-opacity backdrop-blur-sm" 
              aria-hidden="true" 
              onClick={() => setShowReattemptModal(false)}
            ></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full border border-gray-100">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div 
                    className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full sm:mx-0 sm:h-10 sm:w-10"
                    style={{ backgroundColor: `${BRAND_COLORS.darkBlue}10` }}
                  >
                    <RefreshCw className="h-5 w-5" style={{ color: BRAND_COLORS.darkBlue }} aria-hidden="true" />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-bold text-gray-900" id="modal-title">
                      Reattempt Request
                    </h3>
                    <p className="text-sm text-gray-400 mb-4 font-medium">ID: {selectedRequest.id}</p>
                    
                    <div className="mt-2">
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Merchant Note for Delivery Agent
                      </label>
                      <textarea
                        rows={3}
                        className="bg-white shadow-sm block w-full sm:text-sm border-gray-300 rounded-xl p-3 border outline-none transition-all"
                        style={{ caretColor: BRAND_COLORS.darkBlue }}
                        onFocus={(e) => {
                          e.currentTarget.style.boxShadow = `0 0 0 2px ${BRAND_COLORS.darkBlue}20`;
                          e.currentTarget.style.borderColor = BRAND_COLORS.darkBlue;
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.boxShadow = 'none';
                          e.currentTarget.style.borderColor = '#d1d5db';
                        }}
                        placeholder="Write instruction here..."
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50/50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse gap-2">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-xl border border-transparent shadow-sm px-4 py-3 sm:py-2 text-base font-bold text-white hover:opacity-90 transition-all sm:w-auto sm:text-sm"
                  style={{ backgroundColor: BRAND_COLORS.darkBlue }}
                  onClick={submitReattempt}
                >
                  Send Request
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-xl border border-gray-300 shadow-sm px-4 py-3 sm:py-2 bg-white text-base font-bold text-gray-700 hover:bg-gray-50 transition-all sm:mt-0 sm:w-auto sm:text-sm"
                  onClick={() => setShowReattemptModal(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
