import React, { useState, useEffect } from 'react';
import { collection, getDocs, doc, updateDoc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Edit, Save, X, Plus, Trash2, 
  Link as LinkIcon, Video, CreditCard, User as UserIcon 
} from 'lucide-react';

interface Recording {
  title: string;
  url: string;
  date: string;
  completed?: boolean;
}

export interface StudentProfile {
  uid: string;
  email: string;
  displayName: string;
  studentId?: string;
  role: string;
  feeTotal?: number;
  feePaid?: number;
  feeDueDate?: string;
  liveClassLink?: string;
  recordings?: Recording[];
  status?: string;
  createdAt?: string;
  courseProgress?: number;
}

export default function AdminStudents() {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [editingStudent, setEditingStudent] = useState<StudentProfile | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [newStudentData, setNewStudentData] = useState({
    displayName: '',
    email: '',
    studentId: ''
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddNew = async () => {
     if (!newStudentData.email || !newStudentData.displayName) {
       alert("Email and Name are required.");
       return;
     }

     setIsSaving(true);
     try {
       // Manual creation: real auth will still use Google login, but this pre-populates their profile
       const tempUid = `manual_${Date.now()}`; 
       await setDoc(doc(db, 'users', tempUid), {
         ...newStudentData,
         uid: tempUid,
         role: 'student',
         status: 'Pending',
         createdAt: new Date().toISOString()
       });
       fetchStudents();
       setIsAddingNew(false);
       setNewStudentData({ displayName: '', email: '', studentId: '' });
     } catch (e) {
       console.error(e);
     }
     setIsSaving(false);
  };

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const fetched: StudentProfile[] = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data() as StudentProfile;
        // Include everyone or just role === 'student'
        if (data.role !== 'admin') {
          fetched.push({ ...data, uid: docSnap.id });
        }
      });
      setStudents(fetched);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
    setLoading(false);
  };

  const handleEditClick = (student: StudentProfile) => {
    setEditingStudent({
      ...student,
      feeTotal: student.feeTotal || 0,
      feePaid: student.feePaid || 0,
      feeDueDate: student.feeDueDate || '',
      liveClassLink: student.liveClassLink || '',
      recordings: student.recordings || [],
      studentId: student.studentId || '',
      status: student.status || 'Active',
      courseProgress: student.courseProgress || 0,
    });
  };

  const handleSave = async () => {
    if (!editingStudent) return;
    setIsSaving(true);
    try {
      const userRef = doc(db, 'users', editingStudent.uid);
      await updateDoc(userRef, {
        displayName: editingStudent.displayName,
        studentId: editingStudent.studentId,
        status: editingStudent.status,
        feeTotal: Number(editingStudent.feeTotal),
        feePaid: Number(editingStudent.feePaid),
        feeDueDate: editingStudent.feeDueDate,
        liveClassLink: editingStudent.liveClassLink,
        recordings: editingStudent.recordings,
        courseProgress: Number(editingStudent.courseProgress) || 0
      });
      // Update local state
      setStudents(students.map(s => s.uid === editingStudent.uid ? editingStudent : s));
      setEditingStudent(null);
      alert("Student profile updated successfully!");
    } catch (error) {
      console.error("Error saving student:", error);
      alert("Failed to save student data. Please check permissions.");
    }
    setIsSaving(false);
  };

  const addRecording = () => {
    if (!editingStudent) return;
    setEditingStudent({
      ...editingStudent,
      recordings: [...(editingStudent.recordings || []), { title: '', url: '', date: '' }]
    });
  };

  const updateRecording = (index: number, field: keyof Recording, value: string) => {
    if (!editingStudent) return;
    const newRecordings = [...(editingStudent.recordings || [])];
    newRecordings[index] = { ...newRecordings[index], [field]: value };
    setEditingStudent({ ...editingStudent, recordings: newRecordings });
  };

  const removeRecording = (index: number) => {
    if (!editingStudent) return;
    const newRecordings = [...(editingStudent.recordings || [])];
    newRecordings.splice(index, 1);
    setEditingStudent({ ...editingStudent, recordings: newRecordings });
  };

  const handleDelete = async (uid: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this student profile? This cannot be undone.")) return;
    try {
      await deleteDoc(doc(db, 'users', uid));
      setStudents(students.filter(s => s.uid !== uid));
    } catch (e) {
      console.error(e);
      alert("Failed to delete student.");
    }
  };

  const filteredStudents = students.filter(s => 
    s.displayName?.toLowerCase().includes(search.toLowerCase()) || 
    s.email?.toLowerCase().includes(search.toLowerCase()) ||
    s.studentId?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-full gap-6">
      {/* Student List */}
      <div className={`flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col ${editingStudent ? 'hidden lg:flex' : 'flex'}`}>
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="font-bold text-[#032B5B] text-lg">Student Directory</h2>
            <button 
              onClick={() => setIsAddingNew(true)}
              className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-lg hover:bg-emerald-600 transition-colors flex items-center gap-1.5"
            >
              <Plus size={14} /> Add Student
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search students..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-full sm:w-64 focus:outline-none focus:border-sap-blue focus:ring-1 focus:ring-sap-blue"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-0">
          {loading ? (
            <div className="flex items-center justify-center h-40 text-gray-500">Loading students...</div>
          ) : (
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="sticky top-0 bg-gray-50 border-b border-gray-100 z-10">
                <tr className="text-gray-500 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-medium">Student Name</th>
                  <th className="py-4 px-6 font-medium">Student ID</th>
                  <th className="py-4 px-6 font-medium">Status</th>
                  <th className="py-4 px-6 font-medium">Fee Pending</th>
                  <th className="py-4 px-6 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500">
                      No students found.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => {
                     const feeTotal = student.feeTotal || 0;
                     const feePaid = student.feePaid || 0;
                     const pending = feeTotal - feePaid;
                     
                     return (
                      <tr key={student.uid} className="hover:bg-blue-50/50 transition-colors">
                        <td className="py-4 px-6">
                          <div className="font-medium text-[#032B5B]">{student.displayName || 'No Name'}</div>
                          <div className="text-xs text-gray-500">{student.email}</div>
                        </td>
                        <td className="py-4 px-6 font-mono text-xs">
                          {student.studentId ? student.studentId : <span className="text-gray-400 italic">Not set</span>}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            student.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                            student.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {student.status || 'Active'}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`font-medium ${pending > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                            ₹{pending.toLocaleString()}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right space-x-1">
                          <button 
                            onClick={() => handleEditClick(student)}
                            className="p-2 text-sap-blue hover:bg-sap-blue/10 rounded-lg transition-colors inline-block"
                            title="Edit Profile"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDelete(student.uid)}
                            className="p-2 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors inline-block"
                            title="Delete Student"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Edit Panel */}
      {editingStudent && (
        <div className="w-full lg:w-[500px] xl:w-[600px] bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col shrink-0 lg:animate-in lg:slide-in-from-right-8 z-20">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-navy text-white rounded-t-xl shrink-0">
            <div>
              <h2 className="font-bold flex items-center gap-2">
                <UserIcon size={18} />
                Founder Master Control
              </h2>
              <p className="text-[10px] text-white/60 ml-6">Edit Identity, Records & Access</p>
            </div>
            <button onClick={() => setEditingStudent(null)} className="text-white/70 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            
            {/* Identity & Status */}
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b pb-2">Identity & Access</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-600 font-medium">Display Name</label>
                  <input 
                    type="text" 
                    value={editingStudent.displayName} 
                    onChange={e => setEditingStudent({...editingStudent, displayName: e.target.value})}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-600 font-medium">Student ID (Custom)</label>
                  <input 
                    type="text" 
                    value={editingStudent.studentId || ''} 
                    onChange={e => setEditingStudent({...editingStudent, studentId: e.target.value})}
                    placeholder="e.g. STU-2024-001"
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue font-mono"
                  />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-xs text-gray-600 font-medium">Email (Login ID)</label>
                  <input 
                    type="email" 
                    value={editingStudent.email} 
                    disabled
                    className="w-full p-2.5 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-500 cursor-not-allowed"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Email is tied to Google Auth and cannot be changed here.</p>
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-xs text-gray-600 font-medium">Course Progress (%)</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="0"
                      max="100"
                      value={editingStudent.courseProgress || 0} 
                      onChange={e => setEditingStudent({...editingStudent, courseProgress: Number(e.target.value)})}
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sap-blue"
                    />
                    <span className="text-sm font-bold text-sap-blue w-12 text-right">{editingStudent.courseProgress || 0}%</span>
                  </div>
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-xs text-gray-600 font-medium">Account Status</label>
                  <select 
                    value={editingStudent.status}
                    onChange={e => setEditingStudent({...editingStudent, status: e.target.value})}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none"
                  >
                    <option value="Active">Active (Full Access)</option>
                    <option value="Pending">Pending (Limited Access)</option>
                    <option value="Inactive">Inactive (Suspended)</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Finance & Fees */}
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b pb-2 flex items-center gap-1">
                <CreditCard size={14} /> Fees & Finances
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-600 font-medium">Total Course Fee (₹)</label>
                  <input 
                    type="number" 
                    value={editingStudent.feeTotal} 
                    onChange={e => setEditingStudent({...editingStudent, feeTotal: Number(e.target.value)})}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-600 font-medium">Fee Paid (₹)</label>
                  <input 
                    type="number" 
                    value={editingStudent.feePaid} 
                    onChange={e => setEditingStudent({...editingStudent, feePaid: Number(e.target.value)})}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue"
                  />
                </div>
                <div className="space-y-1 col-span-2 sm:col-span-1">
                  <label className="text-xs text-gray-600 font-medium">Pending Balance (Auto)</label>
                  <div className="w-full p-2.5 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-700 font-medium">
                    ₹{((editingStudent.feeTotal || 0) - (editingStudent.feePaid || 0)).toLocaleString()}
                  </div>
                </div>
                <div className="space-y-1 col-span-2 sm:col-span-1">
                  <label className="text-xs text-gray-600 font-medium">Due Date</label>
                  <input 
                    type="date" 
                    value={editingStudent.feeDueDate || ''} 
                    onChange={e => setEditingStudent({...editingStudent, feeDueDate: e.target.value})}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue"
                  />
                </div>
              </div>
            </section>

            {/* Live Class & Recordings */}
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b pb-2 flex items-center gap-1">
                <Video size={14} /> Classes & Material
              </h3>
              
              <div className="space-y-1">
                <label className="text-xs text-gray-600 font-medium">Personal Live Class Link (Zoom/Meet)</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <input 
                    type="url" 
                    value={editingStudent.liveClassLink || ''} 
                    onChange={e => setEditingStudent({...editingStudent, liveClassLink: e.target.value})}
                    placeholder="https://zoom.us/j/..."
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-gray-600 font-medium">Class Recordings Access</label>
                  <button 
                    onClick={addRecording}
                    className="text-xs text-sap-blue font-bold flex items-center gap-1 hover:bg-sap-blue/10 px-2 py-1 rounded"
                  >
                    <Plus size={12} /> Add Video
                  </button>
                </div>
                
                {(!editingStudent.recordings || editingStudent.recordings.length === 0) && (
                  <div className="p-4 border border-dashed border-gray-300 rounded-lg text-center text-xs text-gray-500">
                    No recordings uploaded for this student yet.
                  </div>
                )}

                <div className="space-y-3">
                  {editingStudent.recordings?.map((rec, index) => (
                    <div key={index} className="flex gap-2 items-start p-3 bg-gray-50 border border-gray-200 rounded-lg relative group">
                      <div className="flex-1 space-y-2">
                        <input 
                          type="text" 
                          placeholder="Video Title (e.g. Session 1: Basics)"
                          value={rec.title}
                          onChange={(e) => updateRecording(index, 'title', e.target.value)}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded focus:border-sap-blue focus:outline-none"
                        />
                        <div className="flex gap-2">
                          <input 
                            type="url" 
                            placeholder="Video Link (Drive/Vimeo/Youtube)"
                            value={rec.url}
                            onChange={(e) => updateRecording(index, 'url', e.target.value)}
                            className="flex-1 px-2 py-1.5 text-xs border border-gray-200 rounded focus:border-sap-blue focus:outline-none"
                          />
                          <input 
                            type="date" 
                            value={rec.date}
                            onChange={(e) => updateRecording(index, 'date', e.target.value)}
                            className="w-32 px-2 py-1.5 text-xs border border-gray-200 rounded focus:border-sap-blue focus:outline-none"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox"
                            checked={rec.completed || false}
                            onChange={(e) => updateRecording(index, 'completed', e.target.checked as any)}
                            id={`completed-${index}`}
                            className="rounded border-gray-300 text-sap-blue focus:ring-sap-blue"
                          />
                          <label htmlFor={`completed-${index}`} className="text-[10px] text-gray-500 font-medium cursor-pointer">Mark as Completed</label>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeRecording(index)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"
                        title="Remove recording"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-xl shrink-0 flex justify-end gap-3">
            <button 
              onClick={() => setEditingStudent(null)}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className="px-5 py-2 bg-sap-blue text-white text-sm font-bold rounded-lg hover:bg-navy transition-colors flex items-center gap-2 disabled:opacity-70"
            >
              <Save size={16} />
              {isSaving ? 'Saving Updates...' : 'Save Student Data'}
            </button>
          </div>
        </div>
      )}

      {/* Add New Student Modal */}
      {isAddingNew && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-100 w-full max-w-md overflow-hidden"
          >
            <div className="p-6 bg-navy text-white flex justify-between items-center">
              <h3 className="font-bold">Add New Student Profile</h3>
              <button onClick={() => setIsAddingNew(false)} className="text-white/70 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-xs text-gray-500 mb-4">
                This manually creates a student record. The student must still log in with their Google account using this precise email address to access the portal.
              </p>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 uppercase">Full Name</label>
                <input 
                  type="text" 
                  value={newStudentData.displayName}
                  onChange={e => setNewStudentData({...newStudentData, displayName: e.target.value})}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue"
                  placeholder="e.g. John Doe"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 uppercase">Email ID (MUST MATCH GOOGLE EMAIL)</label>
                <input 
                  type="email" 
                  value={newStudentData.email}
                  onChange={e => setNewStudentData({...newStudentData, email: e.target.value})}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue"
                  placeholder="name@gmail.com"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 uppercase">Student ID (Optional)</label>
                <input 
                  type="text" 
                  value={newStudentData.studentId}
                  onChange={e => setNewStudentData({...newStudentData, studentId: e.target.value})}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-1 focus:ring-sap-blue"
                  placeholder="Auto-generated if empty"
                />
              </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button 
                onClick={() => setIsAddingNew(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddNew}
                disabled={isSaving}
                className="px-6 py-2 bg-emerald-500 text-white rounded-lg text-sm font-bold hover:bg-emerald-600 disabled:opacity-50 flex items-center gap-2"
              >
                <Plus size={16} />
                {isSaving ? 'Creating...' : 'Create Profile'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
