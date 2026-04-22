import { useEffect, useState } from 'react';
import { PlayCircle, Clock, FileText, TrendingUp, AlertCircle, Video, CheckCircle2, Calendar, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { StudentProfile } from '../admin/AdminStudents';

export default function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [globalSettings, setGlobalSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.uid) {
      fetchData(user.uid);
    }
  }, [user]);

  const fetchData = async (uid: string) => {
    try {
      const userRef = doc(db, 'users', uid);
      const settingsRef = doc(db, 'metadata', 'settings');
      
      const [userSnap, settingsSnap] = await Promise.all([
        getDoc(userRef),
        getDoc(settingsRef)
      ]);

      if (userSnap.exists()) {
        setProfile(userSnap.data() as StudentProfile);
      }
      if (settingsSnap.exists()) {
        setGlobalSettings(settingsSnap.data());
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading your profile...</div>;
  }

  const feeTotal = profile?.feeTotal || 0;
  const feePaid = profile?.feePaid || 0;
  const pendingFee = feeTotal - feePaid;
  const hasPending = pendingFee > 0;
  const progress = profile?.courseProgress || 0;

  // Recent recordings (first 3)
  const recentRecordings = profile?.recordings?.slice(0, 3) || [];

  return (
    <div className="space-y-6">
      {/* Global Announcement */}
      {globalSettings?.portalAnnouncement && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-sap-blue/10 border border-sap-blue/20 p-4 rounded-xl flex items-center gap-4 text-sap-blue"
        >
          <Bell className="shrink-0" size={20} />
          <div className="text-sm font-medium">
            <span className="font-bold uppercase tracking-wider text-[10px] bg-sap-blue text-white px-2 py-0.5 rounded mr-2">Notice</span>
            {globalSettings.portalAnnouncement}
          </div>
        </motion.div>
      )}

      {/* Top Welcome & ID */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-sap-blue/10 rounded-full flex items-center justify-center text-sap-blue font-bold text-xl">
            {profile?.displayName?.charAt(0) || 'S'}
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#032B5B]">Welcome back, {profile?.displayName || 'Student'}!</h1>
            <p className="text-sm text-gray-500 mt-1">Check your latest updates and continue your SAP journey.</p>
          </div>
        </div>
        <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Student ID</div>
          <div className="font-mono font-bold text-sap-blue">{profile?.studentId || 'UNASSIGNED'}</div>
        </div>
      </div>

      {/* Course Overall Progress */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-sap-blue" />
            <h3 className="font-bold text-[#032B5B]">Overall Course Progress</h3>
          </div>
          <span className="text-sm font-bold text-sap-blue">{progress}% Completed</span>
        </div>
        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-sap-blue h-full shadow-[0_0_10px_rgba(15,170,255,0.4)]"
          />
        </div>
        <div className="mt-4 flex justify-between text-[11px] text-gray-400 uppercase font-medium tracking-wider">
          <span>Batch Started</span>
          <span>Certification Ready</span>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-emerald-500">
          <div className="text-gray-400 text-xs font-medium uppercase mb-1">Account Status</div>
          <div className="text-xl font-bold text-[#032B5B]">{profile?.status || 'Active'}</div>
          <div className="text-[10px] text-emerald-600 font-medium mt-3">✓ Good standing</div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-[#D4AF37]">
          <div className="text-gray-400 text-xs font-medium uppercase mb-1">Fee Status</div>
          <div className="text-2xl font-bold">₹{pendingFee.toLocaleString()} <span className={`text-[10px] font-normal ml-1 ${hasPending ? 'text-red-500' : 'text-emerald-500'}`}>{hasPending ? 'Pending' : 'Cleared'}</span></div>
          {hasPending && profile?.feeDueDate && (
            <div className="text-[10px] text-red-500 font-semibold mt-1">Due: {profile.feeDueDate}</div>
          )}
          {hasPending && (
            <div className="text-[10px] text-[#D4AF37] font-semibold mt-3 underline cursor-pointer hover:text-[#b8952b]">PAY NOW VIA PAYMENT GATEWAY</div>
          )}
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-[#0FAAFF]">
          <div className="text-gray-400 text-xs font-medium uppercase mb-1">Total Paid</div>
          <div className="text-2xl font-bold text-[#032B5B]">₹{feePaid.toLocaleString()}</div>
          <div className="w-full bg-gray-100 h-1.5 mt-3 rounded-full overflow-hidden">
            <div className="bg-[#0FAAFF] h-full transition-all" style={{ width: feeTotal > 0 ? `${(feePaid / feeTotal) * 100}%` : '0%' }}></div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-indigo-500">
          <div className="text-gray-400 text-xs font-medium uppercase mb-1">Live Class</div>
          {profile?.liveClassLink ? (
             <a href={profile.liveClassLink} target="_blank" rel="noreferrer" className="inline-block mt-1">
               <div className="px-4 py-1.5 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2">
                 <Video size={14} /> Join Meeting Now
               </div>
             </a>
          ) : (
            <div className="text-sm font-medium text-gray-400 mt-2 italic">Class starts shortly</div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Module / Recordings Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="bg-[#032B5B] px-6 py-4 flex items-center justify-between">
              <div className="text-white font-medium text-sm md:text-base flex items-center gap-2">
                <PlayCircle size={18} />
                Your Class Recordings
              </div>
              <div className="text-[10px] text-white/60 font-bold uppercase tracking-widest">
                {profile?.recordings?.length || 0} Total Sessions
              </div>
            </div>
            <div className="p-0">
               {(!profile?.recordings || profile.recordings.length === 0) ? (
                 <div className="p-8 text-center text-gray-500 text-sm italic">
                   No class recordings are currently available for your account.
                 </div>
               ) : (
                 <div className="divide-y divide-gray-100">
                   {profile.recordings.map((rec, i) => (
                     <div key={i} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition-colors group">
                       <div className="flex items-start gap-4">
                         <div className={`mt-0.5 ${rec.completed ? 'text-emerald-500' : 'text-gray-300'}`}>
                           <CheckCircle2 size={18} />
                         </div>
                         <div>
                           <h4 className="font-bold text-[#032B5B] text-sm group-hover:text-sap-blue transition-colors">{rec.title || `Recording ${i+1}`}</h4>
                           <div className="flex items-center gap-3 mt-1">
                             {rec.date && <div className="text-[10px] text-gray-400 flex items-center gap-1 font-medium"><Clock size={10}/> {rec.date}</div>}
                             {rec.completed && <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter bg-emerald-100 px-1.5 rounded">Completed</span>}
                           </div>
                         </div>
                       </div>
                       <a 
                         href={rec.url} 
                         target="_blank" 
                         rel="noreferrer"
                         className="px-4 py-2 bg-gray-100 text-[#032B5B] hover:bg-sap-blue hover:text-white transition-colors text-xs font-bold rounded flex items-center justify-center gap-2"
                       >
                         <PlayCircle size={14} /> Watch Now
                       </a>
                     </div>
                   ))}
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Access & Alerts */}
        <div className="space-y-6">
          {/* Quick Access */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h4 className="font-bold mb-4 flex items-center gap-2 text-[#032B5B]">
              <Calendar size={18} className="text-sap-blue" />
              Quick Access
            </h4>
            <div className="space-y-3">
              {recentRecordings.length > 0 ? recentRecordings.map((rec, i) => (
                <a key={i} href={rec.url} target="_blank" rel="noreferrer" className="block p-3 rounded-lg border border-gray-100 hover:border-sap-blue hover:bg-blue-50 transition-all">
                  <div className="text-xs font-bold text-[#032B5B] truncate">{rec.title}</div>
                  <div className="text-[10px] text-gray-400 mt-1">Recently Added</div>
                </a>
              )) : (
                <div className="text-xs text-gray-400 italic">No recent activity</div>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h4 className="font-bold mb-4 flex items-center gap-2 text-[#032B5B]">
               <AlertCircle size={18} className="text-[#D4AF37]" />
               Alert & Status
             </h4>
             <div className="space-y-4">
               {hasPending ? (
                 <div className="bg-red-50 p-4 rounded-lg flex items-start gap-3">
                   <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={16} />
                   <div>
                     <div className="text-sm font-bold text-red-700">Fee Pending</div>
                     <div className="text-xs text-red-600 mt-1">Please clear your pending balance of ₹{pendingFee.toLocaleString()} before the due date to avoid class interruption.</div>
                   </div>
                 </div>
               ) : (
                 <div className="bg-emerald-50 p-4 rounded-lg flex items-start gap-3">
                   <TrendingUp className="text-emerald-500 shrink-0 mt-0.5" size={16} />
                   <div>
                     <div className="text-sm font-bold text-emerald-700">All Clear!</div>
                     <div className="text-xs text-emerald-600 mt-1">Your fees are fully paid up. Focus on your learning!</div>
                   </div>
                 </div>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
