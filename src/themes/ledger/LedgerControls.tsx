import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

interface LedgerControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onNext: () => void;
  onPrev: () => void;
  onAdjustTime: (seconds: number) => void;
}

export function LedgerControls({ isRunning, onToggle, onReset, onNext, onPrev, onAdjustTime }: LedgerControlsProps) {
  return (
    <div className="w-full flex flex-col gap-3">
      <div className="grid grid-cols-[auto_1fr_auto] gap-3">
        <button onClick={onPrev} className="btn h-16 px-4 sm:px-6 flex items-center gap-2" title="Previous Level">
          <SkipBack size={16} />
          <span className="ctl-text hidden sm:inline">Prev</span>
        </button>

        <button
          onClick={onToggle}
          className={`btn h-16 px-3 whitespace-nowrap flex items-center justify-center gap-3 !text-[15px] !font-semibold ${
            isRunning
              ? ''
              : '!bg-paper !text-ink !border-paper hover:!bg-white'
          }`}
          title={isRunning ? 'Pause' : 'Start'}
        >
          {isRunning ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          {isRunning ? 'Pause' : <>Start<span className="ctl-text"> clock</span></>}
        </button>

        <button onClick={onNext} className="btn h-16 px-4 sm:px-6 flex items-center gap-2" title="Next Level">
          <span className="ctl-text hidden sm:inline">Next</span>
          <SkipForward size={16} />
        </button>
      </div>

      <div className="grid grid-cols-5 gap-3">
        <button onClick={() => onAdjustTime(-60)} className="btn h-11">−1m</button>
        <button onClick={() => onAdjustTime(-10)} className="btn h-11">−10s</button>
        <button onClick={onReset} className="btn h-11 flex items-center justify-center gap-2 hover:!text-signal hover:!border-signal" title="Reset Timer">
          <RotateCcw size={14} />
          <span className="ctl-text hidden sm:inline">Reset</span>
        </button>
        <button onClick={() => onAdjustTime(10)} className="btn h-11">+10s</button>
        <button onClick={() => onAdjustTime(60)} className="btn h-11">+1m</button>
      </div>
    </div>
  );
}
