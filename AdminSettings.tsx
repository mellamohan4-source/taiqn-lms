import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Save, Settings, Globe, MessageCircle, Mail, Bell, ShieldCheck } from 'lucide-react';

interface GlobalSettings {
  businessName: string;
  tagline: string;
  whatsappNumber: string;
  supportEmail: string;
  officeAddress: string;
  portalAnnouncement: string;
  maintenanceMode: boolean;
  enableSelfRegistration: boolean;
}

export default function AdminSettings() {
  const [settings, setSettings] = useState<GlobalSettings>({
    businessName: 'NexERP Technologies',
    tagline: 'Empowering the Next Generation of ERP Professionals',
    whatsappNumber: '+919999999999',
    supportEmail: 'contact@nexerp.com',
    officeAddress: '123 ERP Plaza, Tech Center, Bangalore',
    portalAnnouncement: 'Welcome to the new academic session!',
    maintenanceMode: false,
    enableSelfRegistration: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const docRef = doc(db, 'metadata', 'settings');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setSettings(docSnap.data() as GlobalSettings);
      }
    } catch (error) {
      console.error("Error fetching settings:", error);
    }
    setLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'metadata', 'settings'), settings);
      alert("Application settings updated successfully!");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Failed to save settings.");
    }
    setSaving(false);
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading settings...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-sap-blue/10 rounded-lg text-sap-blue">
            <Settings size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#032B5B]">System Settings</h2>
            <p className="text-sm text-gray-500">Manage global configurations for NexERP platform</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Identity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2 font-bold text-[#032B5B] text-sm uppercase tracking-wider">
            <Globe size={16} /> Public Identity
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-600 uppercase">Business Name</label>
              <input 
                type="text" 
                value={settings.businessName}
                onChange={e => setSettings({...settings, businessName: e.target.value})}
                className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-sap-blue focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-600 uppercase">Tagline / Motto</label>
              <input 
                type="text" 
                value={settings.tagline}
                onChange={e => setSettings({...settings, tagline: e.target.value})}
                className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-sap-blue focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Contact Configuration */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2 font-bold text-[#032B5B] text-sm uppercase tracking-wider">
            <MessageCircle size={16} /> Contact & Support
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-600 uppercase">WhatsApp Helpdesk Number</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={settings.whatsappNumber}
                  onChange={e => setSettings({...settings, whatsappNumber: e.target.value})}
                  placeholder="+91..."
                  className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-sap-blue focus:outline-none"
                />
              </div>
              <p className="text-[10px] text-gray-400">Controls the destination of the landing page WhatsApp button.</p>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-600 uppercase">Support Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input 
                  type="email" 
                  value={settings.supportEmail}
                  onChange={e => setSettings({...settings, supportEmail: e.target.value})}
                  className="w-full p-2.5 pl-9 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-sap-blue focus:outline-none"
                />
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-gray-600 uppercase">Office Address</label>
              <textarea 
                rows={2}
                value={settings.officeAddress}
                onChange={e => setSettings({...settings, officeAddress: e.target.value})}
                className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-sap-blue focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Portal Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2 font-bold text-[#032B5B] text-sm uppercase tracking-wider">
            <Bell size={16} /> Portal & Communication
          </div>
          <div className="p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-600 uppercase italic text-sap-blue">Global Student Announcement</label>
              <textarea 
                rows={3}
                value={settings.portalAnnouncement}
                onChange={e => setSettings({...settings, portalAnnouncement: e.target.value})}
                className="w-full p-3 border border-sap-blue/20 bg-sap-blue/5 rounded-lg text-sm focus:bg-white focus:outline-none"
                placeholder="Type an announcement to show to all students inside their portal..."
              />
              <p className="text-[10px] text-gray-500">This banner will appear at the top of every student\'s dashboard.</p>
            </div>
          </div>
        </div>

        {/* System Gates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2 font-bold text-[#032B5B] text-sm uppercase tracking-wider">
            <ShieldCheck size={16} /> System Access
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="text-sm font-bold text-[#032B5B]">Maintenance Mode</div>
                <div className="text-xs text-gray-500">Block public access while updating</div>
              </div>
              <button 
                type="button"
                onClick={() => setSettings({...settings, maintenanceMode: !settings.maintenanceMode})}
                className={`w-12 h-6 rounded-full transition-colors relative ${settings.maintenanceMode ? 'bg-red-500' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.maintenanceMode ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="text-sm font-bold text-[#032B5B]">Open Registration</div>
                <div className="text-xs text-gray-500">Allow new students to sign up</div>
              </div>
              <button 
                type="button"
                onClick={() => setSettings({...settings, enableSelfRegistration: !settings.enableSelfRegistration})}
                className={`w-12 h-6 rounded-full transition-colors relative ${settings.enableSelfRegistration ? 'bg-emerald-500' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.enableSelfRegistration ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 pb-12">
          <button 
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-sap-blue text-white rounded-xl font-bold hover:bg-navy transition-all shadow-lg flex items-center gap-2 disabled:opacity-50"
          >
            <Save size={18} />
            {saving ? 'UPDATING...' : 'SAVE ALL SETTINGS'}
          </button>
        </div>
      </form>
    </div>
  );
}
