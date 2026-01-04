
import React from 'react';
import { ProficiencyLevel, Language, Gender } from '../types';
import { LEVELS, LANGUAGES } from '../constants';

interface SettingsProps {
  level: ProficiencyLevel;
  setLevel: (l: ProficiencyLevel) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  gender: Gender;
  setGender: (g: Gender) => void;
}

const Settings: React.FC<SettingsProps> = ({ level, setLevel, language, setLanguage, gender, setGender }) => {
  return (
    <div className="p-6 space-y-6">
      <section>
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Proficiency Level</label>
        <div className="grid grid-cols-3 gap-2">
          {LEVELS.map(l => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`py-2 text-sm font-bold rounded-lg transition-all ${
                level === l 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </section>

      <section>
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Target Language</label>
        <div className="flex space-x-2">
          {LANGUAGES.map(lang => (
            <button
              key={lang.value}
              onClick={() => setLanguage(lang.value)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                language === lang.value 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </section>

      <section>
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Buddy Persona</label>
        <div className="flex space-x-2">
          {['Male', 'Female'].map((g) => (
            <button
              key={g}
              onClick={() => setGender(g as Gender)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                gender === g 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Settings;
