'use client';

import { useSettingsStore } from '@/lib/stores/settings-store';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useStudyStore } from '@/lib/stores/study-store';
import { useVisualLearningStore } from '@/lib/stores/visual-learning-store';
import { useChatStore } from '@/lib/stores/chat-store';
import { Download, Upload, Trash2, Volume2, Mic } from 'lucide-react';

export function AccessibilitySettings() {
  const { enableTTS, enableSTT, setEnableTTS, setEnableSTT } = useSettingsStore();

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Accessibility</h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-muted-foreground" />
            <Label className="text-foreground">Text-to-Speech (TTS)</Label>
          </div>
          <button
            onClick={() => setEnableTTS(!enableTTS)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              enableTTS ? 'bg-primary' : 'bg-muted'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-background transition-transform ${
                enableTTS ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mic className="w-5 h-5 text-muted-foreground" />
            <Label className="text-foreground">Speech-to-Text (STT)</Label>
          </div>
          <button
            onClick={() => setEnableSTT(!enableSTT)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              enableSTT ? 'bg-primary' : 'bg-muted'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-background transition-transform ${
                enableSTT ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export function DataManagement() {
  const { clearAllTasks } = useStudyStore();
  const { clearSearchHistory } = useVisualLearningStore();
  const { clearDoubtBotConversation, clearConsultantConversation } = useChatStore();

  const handleExportData = () => {
    const appState = {
      study: localStorage.getItem('study-store'),
      visualLearning: localStorage.getItem('visual-learning-store'),
      chat: localStorage.getItem('chat-store'),
      focus: localStorage.getItem('focus-store'),
      settings: localStorage.getItem('settings-store'),
      timestamp: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(appState, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `studyai-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      clearAllTasks();
      clearSearchHistory();
      clearDoubtBotConversation();
      clearConsultantConversation();
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Data Management</h3>

      <div className="space-y-3">
        <Button onClick={handleExportData} className="w-full" variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Data Backup
        </Button>

        <Button className="w-full" variant="outline">
          <Upload className="w-4 h-4 mr-2" />
          Import Data Backup
        </Button>

        <Button
          onClick={handleClearAllData}
          className="w-full text-destructive hover:text-destructive"
          variant="outline"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Clear All Data
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Your data is stored locally in your browser. Always keep a backup of important information.
      </p>
    </div>
  );
}

export function AppInfo() {
  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      <h3 className="text-lg font-semibold text-foreground">About StudyAI</h3>

      <div className="space-y-2 text-sm">
        <p className="text-foreground">
          <span className="font-semibold">Version:</span> 1.0.0
        </p>
        <p className="text-foreground">
          <span className="font-semibold">Built with:</span> Next.js, React, Tailwind CSS, Zustand
        </p>
        <p className="text-muted-foreground leading-relaxed">
          StudyAI is an intelligent study companion designed to help you organize your learning, clarify
          doubts, and maintain focus. All your data is stored locally on your device.
        </p>
      </div>
    </div>
  );
}
