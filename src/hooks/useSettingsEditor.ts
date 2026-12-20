import React, { useState, useRef } from 'react';
import {
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { BlindLevel, TournamentConfig } from '../types';
import { DEFAULT_LEVELS } from '../constants';
import { parseStructureFromFile } from '../services/gemini';

export interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  levels: BlindLevel[];
  onSave: (levels: BlindLevel[]) => void;
  tournamentStats: TournamentConfig;
  onSaveStats: (stats: TournamentConfig) => void;
}

export type SettingsTab = 'structure' | 'tournament';

const renumberLevels = (levels: BlindLevel[]) => {
  let levelCount = 0;
  return levels.map(lvl => {
    if (lvl.isBreak) return lvl;

    levelCount++;
    if (lvl.label?.match(/^Level \d+$/) || lvl.label === 'New Level') {
      return { ...lvl, label: `Level ${levelCount}` };
    }
    return lvl;
  });
};

/**
 * All state and behaviour of the settings modal, shared by every theme so the
 * editors stay functionally identical and only differ in looks.
 */
export function useSettingsEditor({ onClose, levels: initialLevels, onSave, tournamentStats, onSaveStats }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('structure');
  const [editedLevels, setEditedLevels] = useState<BlindLevel[]>(JSON.parse(JSON.stringify(initialLevels)));
  const [editedStats, setEditedStats] = useState<TournamentConfig>({ ...tournamentStats });
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleChange = (index: number, field: keyof BlindLevel, value: any) => {
    const newLevels = [...editedLevels];
    newLevels[index] = { ...newLevels[index], [field]: value };

    if (field === 'isBreak' && value === true) {
      newLevels[index].smallBlind = 0;
      newLevels[index].bigBlind = 0;
      newLevels[index].ante = 0;
      newLevels[index].label = 'Break';
    } else if (field === 'isBreak' && value === false) {
      const prevLevel = newLevels[index - 1];
      if (prevLevel && !prevLevel.isBreak) {
        newLevels[index].smallBlind = prevLevel.smallBlind;
        newLevels[index].bigBlind = prevLevel.bigBlind;
      } else {
        newLevels[index].smallBlind = 25;
        newLevels[index].bigBlind = 50;
      }
      newLevels[index].label = 'New Level';
    }

    if (field === 'isBreak') {
      setEditedLevels(renumberLevels(newLevels));
    } else {
      setEditedLevels(newLevels);
    }
  };

  const addLevel = () => {
    const lastLevel = editedLevels[editedLevels.length - 1];
    const newLevel: BlindLevel = {
      id: Math.random().toString(36).substr(2, 9),
      smallBlind: lastLevel && !lastLevel.isBreak ? lastLevel.smallBlind * 2 : 25,
      bigBlind: lastLevel && !lastLevel.isBreak ? lastLevel.bigBlind * 2 : 50,
      duration: lastLevel ? lastLevel.duration : 15,
      isBreak: false,
      label: 'New Level'
    };
    setEditedLevels(renumberLevels([...editedLevels, newLevel]));
  };

  const insertLevel = (index: number) => {
    const newLevels = [...editedLevels];
    const currentLevel = newLevels[index];

    const newLevel: BlindLevel = {
      id: Math.random().toString(36).substr(2, 9),
      smallBlind: currentLevel.smallBlind,
      bigBlind: currentLevel.bigBlind,
      ante: currentLevel.ante,
      duration: currentLevel.duration,
      isBreak: false,
      label: 'New Level'
    };

    newLevels.splice(index + 1, 0, newLevel);
    setEditedLevels(renumberLevels(newLevels));
  };

  const removeLevel = (index: number) => {
    const newLevels = editedLevels.filter((_, i) => i !== index);
    setEditedLevels(renumberLevels(newLevels));
  };

  const handleResetDefaults = () => {
    if (confirm('Are you sure you want to reset to the default structure?')) {
      setEditedLevels(JSON.parse(JSON.stringify(DEFAULT_LEVELS)));
    }
  };

  const handleExport = () => {
    const data = {
      version: '1.0',
      timestamp: new Date().toISOString(),
      levels: editedLevels,
      stats: editedStats
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `poker-tournament-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.name.endsWith('.json')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = JSON.parse(event.target?.result as string);
          if (content.levels && Array.isArray(content.levels)) {
            setEditedLevels(content.levels);
            if (content.stats) {
              setEditedStats(content.stats);
            }
            alert('Tournament data imported successfully!');
          } else {
            throw new Error('Invalid format');
          }
        } catch (err) {
          alert('Error parsing JSON file. Make sure it is a valid export.');
        }
      };
      reader.readAsText(file);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsImporting(true);
    try {
      const parsedLevels = await parseStructureFromFile(file);
      if (parsedLevels && parsedLevels.length > 0) {
        setEditedLevels(parsedLevels);
      } else {
        alert('Could not extract a valid structure from this file.');
      }
    } catch (error) {
      console.error(error);
      alert('Error importing structure. Please try again.');
    } finally {
      setIsImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setEditedLevels((items: BlindLevel[]) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        const newItems = arrayMove(items, oldIndex, newIndex);
        return renumberLevels(newItems);
      });
    }
  };

  const handleSave = () => {
    onSave(editedLevels);
    onSaveStats(editedStats);
    onClose();
  };

  return {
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
  };
}
