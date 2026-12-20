import React from 'react';
import { X, Plus, Trash2, RotateCcw, Upload, Download, Loader2, CornerRightDown, GripVertical, ChevronUp, ChevronDown } from 'lucide-react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { BlindLevel } from '../../types';
import { useSettingsEditor, SettingsModalProps } from '../../hooks/useSettingsEditor';

function NumberField({ value, onChange, min = 0, label, className = '' }: { value: number; onChange: (v: number) => void; min?: number; label?: string; className?: string }) {
  return (
    <label className={`block ${className}`}>
      {label && <span className="label block mb-1.5">{label}</span>}
      <span className="relative flex">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value) || 0)}
          className="field w-full h-10 pl-2.5 pr-8 tabular-nums"
        />
        <span className="absolute right-px top-px bottom-px w-6 flex flex-col border-l border-rule">
          <button type="button" tabIndex={-1} onClick={() => onChange(value + 1)} className="flex-1 flex items-center justify-center text-muted hover:text-ink hover:bg-paper" aria-label="Increase">
            <ChevronUp size={11} />
          </button>
          <button type="button" tabIndex={-1} onClick={() => onChange(Math.max(min, value - 1))} className="flex-1 flex items-center justify-center text-muted hover:text-ink hover:bg-paper border-t border-rule" aria-label="Decrease">
            <ChevronDown size={11} />
          </button>
        </span>
      </span>
    </label>
  );
}

const SortableRow: React.FC<{
  level: BlindLevel;
  index: number;
  handleChange: (index: number, field: keyof BlindLevel, value: any) => void;
  insertLevel: (index: number) => void;
  removeLevel: (index: number) => void;
}> = ({ level, index, handleChange, insertLevel, removeLevel }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: level.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    position: isDragging ? ('relative' as const) : undefined,
  };

  return (
    <tr ref={setNodeRef} style={style} className={`border-b border-rule ${isDragging ? 'bg-ink-3' : ''}`}>
      <td className="py-2 pl-1 pr-2">
        <div className="flex items-center gap-1">
          <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-faint hover:text-paper p-1.5 touch-none" aria-label="Drag to reorder">
            <GripVertical size={16} />
          </button>
          <span className="font-plexmono text-faint text-sm w-6 text-center">{String(index + 1).padStart(2, '0')}</span>
        </div>
      </td>
      <td className="py-2 pr-2">
        <select
          value={level.isBreak ? 'break' : 'level'}
          onChange={(e) => handleChange(index, 'isBreak', e.target.value === 'break')}
          className={`field w-full h-10 px-2 uppercase text-xs tracking-[0.1em] cursor-pointer ${level.isBreak ? '!text-felt' : ''}`}
        >
          <option value="level">Level</option>
          <option value="break">Break</option>
        </select>
      </td>
      <td className="py-2 pr-2">
        {!level.isBreak && <NumberField value={level.smallBlind} onChange={(v) => handleChange(index, 'smallBlind', v)} className="min-w-[84px]" />}
      </td>
      <td className="py-2 pr-2">
        {!level.isBreak && <NumberField value={level.bigBlind} onChange={(v) => handleChange(index, 'bigBlind', v)} className="min-w-[84px]" />}
      </td>
      <td className="py-2 pr-2">
        {!level.isBreak && <NumberField value={level.ante || 0} onChange={(v) => handleChange(index, 'ante', v)} className="min-w-[68px]" />}
      </td>
      <td className="py-2 pr-2">
        <NumberField value={level.duration} onChange={(v) => handleChange(index, 'duration', v)} min={1} className="min-w-[64px]" />
      </td>
      <td className="py-2 pr-1 text-right">
        <div className="flex justify-end">
          <button onClick={() => insertLevel(index)} className="p-2 text-faint hover:text-paper" title="Insert Level Below">
            <CornerRightDown size={15} />
          </button>
          <button onClick={() => removeLevel(index)} className="p-2 text-faint hover:text-signal" title="Remove">
            <Trash2 size={15} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export function LedgerSettingsModal(props: SettingsModalProps) {
  const {
    activeTab,
    setActiveTab,
    editedLevels,
    editedStats,
    setEditedStats,
    isImporting,
    fileInputRef,
    sensors,
    handleChange,
    addLevel,
    insertLevel,
    removeLevel,
    handleResetDefaults,
    handleExport,
    handleImportClick,
    handleFileChange,
    handleDragEnd,
    handleSave,
  } = useSettingsEditor(props);
  const { isOpen, onClose } = props;

  if (!isOpen) return null;

  const tab = (id: typeof activeTab, text: string) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`h-14 font-plexmono text-xs uppercase tracking-[0.16em] border-b-2 transition-colors ${
        activeTab === id ? 'border-signal text-paper' : 'border-transparent text-muted hover:text-paper'
      }`}
    >
      {text}
    </button>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-stretch sm:items-center justify-center sm:p-6 bg-black/75" role="dialog" aria-modal="true">
      <div className="bg-ink border border-rule w-full max-w-4xl sm:max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-4 sm:px-6 border-b border-rule">
          <div className="flex gap-6">
            {tab('structure', 'Structure')}
            {tab('tournament', 'Tournament info')}
          </div>
          <div className="flex items-center gap-1">
            <button onClick={handleExport} className="p-2 text-muted hover:text-paper" title="Export All Settings">
              <Download size={18} />
            </button>
            <button onClick={onClose} className="p-2 text-muted hover:text-paper" title="Close">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar p-4 sm:p-6 relative">
          {activeTab === 'structure' && (
            <>
              {isImporting && (
                <div className="absolute inset-0 bg-ink/85 z-10 flex flex-col items-center justify-center gap-3">
                  <Loader2 size={32} className="animate-spin text-signal" />
                  <p className="label !text-paper">Reading file…</p>
                </div>
              )}

              <div className="overflow-x-auto">
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd} modifiers={[restrictToVerticalAxis]}>
                  <table className="w-full text-left border-collapse min-w-[620px] md:min-w-0">
                    <thead>
                      <tr className="border-b border-paper/70">
                        <th className="label pb-2 pl-1 w-20 font-medium">#</th>
                        <th className="label pb-2 w-28 font-medium">Type</th>
                        <th className="label pb-2 font-medium">Small</th>
                        <th className="label pb-2 font-medium">Big</th>
                        <th className="label pb-2 font-medium">Ante</th>
                        <th className="label pb-2 font-medium">Min</th>
                        <th className="pb-2 w-20" />
                      </tr>
                    </thead>
                    <tbody>
                      <SortableContext items={editedLevels.map(l => l.id)} strategy={verticalListSortingStrategy}>
                        {editedLevels.map((level, index) => (
                          <SortableRow
                            key={level.id}
                            level={level}
                            index={index}
                            handleChange={handleChange}
                            insertLevel={insertLevel}
                            removeLevel={removeLevel}
                          />
                        ))}
                      </SortableContext>
                    </tbody>
                  </table>
                </DndContext>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button onClick={addLevel} className="btn h-10 px-4 flex items-center gap-2">
                  <Plus size={14} />
                  Add level
                </button>
                <div className="flex items-center gap-2">
                  <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept=".txt,.xml,.json,.csv" />
                  <button onClick={handleImportClick} disabled={isImporting} className="btn h-10 px-3 flex items-center gap-2">
                    <Upload size={14} />
                    Import
                  </button>
                  <button onClick={handleResetDefaults} className="btn h-10 px-3 flex items-center gap-2 hover:!text-signal hover:!border-signal">
                    <RotateCcw size={14} />
                    Reset
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'tournament' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
              <section>
                <h3 className="font-display font-bold text-2xl uppercase tracking-wide pb-2 mb-5 border-b border-rule">Buy-in &amp; chips</h3>
                <div className="grid grid-cols-2 gap-4">
                  <NumberField label="Buy-in ($)" value={editedStats.buyIn} onChange={(v) => setEditedStats({ ...editedStats, buyIn: v })} />
                  <NumberField label="Starting chips" value={editedStats.startingStack} onChange={(v) => setEditedStats({ ...editedStats, startingStack: v })} />
                  <NumberField label="Rebuy cost ($)" value={editedStats.rebuyCost} onChange={(v) => setEditedStats({ ...editedStats, rebuyCost: v })} />
                  <NumberField label="Rebuy chips" value={editedStats.rebuyStack} onChange={(v) => setEditedStats({ ...editedStats, rebuyStack: v })} />
                  <NumberField label="Add-on cost ($)" value={editedStats.addonCost} onChange={(v) => setEditedStats({ ...editedStats, addonCost: v })} />
                  <NumberField label="Add-on chips" value={editedStats.addonStack} onChange={(v) => setEditedStats({ ...editedStats, addonStack: v })} />
                </div>
              </section>

              <section>
                <h3 className="font-display font-bold text-2xl uppercase tracking-wide pb-2 mb-5 border-b border-rule">Current status</h3>
                <div className="grid grid-cols-2 gap-4">
                  <NumberField label="Total entries" value={editedStats.totalEntries} onChange={(v) => setEditedStats({ ...editedStats, totalEntries: v })} />
                  <NumberField label="Players remaining" value={editedStats.playersRemaining} onChange={(v) => setEditedStats({ ...editedStats, playersRemaining: v })} />
                </div>
                <label className="block mt-4">
                  <span className="label block mb-1.5">Payout structure (one per line, place:percent)</span>
                  <textarea
                    value={editedStats.payouts}
                    onChange={(e) => setEditedStats({ ...editedStats, payouts: e.target.value })}
                    placeholder={'1:70%\n2:30%'}
                    className="field w-full h-32 px-3 py-2 resize-none"
                  />
                </label>
              </section>
            </div>
          )}
        </div>

        <div className="px-4 sm:px-6 py-4 border-t border-rule flex justify-end gap-3">
          <button onClick={onClose} className="btn h-11 px-5 !border-transparent hover:!border-rule">
            Cancel
          </button>
          <button onClick={handleSave} className="btn h-11 px-6 !bg-paper !text-ink !border-paper hover:!bg-white font-semibold">
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
