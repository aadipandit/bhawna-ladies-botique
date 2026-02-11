
import React, { useState } from 'react';
import { Ruler, Check, ChevronRight, ChevronLeft, Info } from 'lucide-react';

interface Step {
  id: string;
  title: string;
  instruction: string;
  image: string;
}

const STEPS: Step[] = [
  { id: 'shoulder', title: 'Shoulder Width', instruction: 'Measure from one shoulder bone to the other across the back.', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=400' },
  { id: 'chest', title: 'Chest / Bust', instruction: 'Wrap the tape around the fullest part of your chest.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400' },
  { id: 'waist', title: 'Waist', instruction: 'Measure around your natural waistline, just above the navel.', image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=400' },
  { id: 'hips', title: 'Hips', instruction: 'Measure around the widest part of your hips.', image: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?q=80&w=400' }
];

const MeasurementGuide: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [measurements, setMeasurements] = useState<Record<string, string>>({});

  const next = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
    else onComplete();
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const step = STEPS[currentStep];

  return (
    <div className="py-6">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold">
          <Ruler size={24} />
        </div>
        <div>
          <h2 className="text-2xl serif font-bold">Measurement Guide</h2>
          <p className="text-gray-500 text-sm">Step {currentStep + 1} of {STEPS.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden shadow-lg border-4 border-pastel-accent">
            <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-gold font-bold text-sm uppercase tracking-widest mb-2">Instructions</span>
          <h3 className="text-3xl serif font-bold mb-4">{step.title}</h3>
          <p className="text-gray-600 mb-8 text-lg">{step.instruction}</p>

          <div className="bg-gray-50 p-6 rounded-2xl mb-8">
            <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wide">Enter Measurement (Inches)</label>
            <input 
              type="number"
              placeholder="e.g. 14.5"
              className="w-full bg-white border-2 border-gray-100 rounded-xl px-4 py-3 text-2xl font-bold focus:border-gold outline-none"
              value={measurements[step.id] || ''}
              onChange={(e) => setMeasurements({...measurements, [step.id]: e.target.value})}
            />
          </div>

          <div className="flex gap-4">
            <button 
              onClick={prev}
              disabled={currentStep === 0}
              className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-100 py-4 rounded-xl font-bold hover:bg-gray-50 disabled:opacity-30"
            >
              <ChevronLeft size={20} /> Back
            </button>
            <button 
              onClick={next}
              className="flex-[2] flex items-center justify-center gap-2 bg-gold text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all"
            >
              {currentStep === STEPS.length - 1 ? 'Finish' : 'Next Step'} <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeasurementGuide;
