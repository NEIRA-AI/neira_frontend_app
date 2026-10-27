export type PreviewStatus = {
  id: string;
  name: string;
  description: string;
  visible: boolean;
  system?: boolean;
};

export type AgentEditorConfig = {
  tools: string[];
  statuses: PreviewStatus[];
  splitMessages: boolean;
  typingEmulation: boolean;
  messageAccumulation: boolean;
  historyAccumulation: boolean;
  privateNote: string;
};

export function createDefaultEditorConfig(): AgentEditorConfig {
  return {
    tools: [],
    statuses: [
      { id: "new", name: "", description: "", visible: true, system: true },
      { id: "qualification", name: "", description: "", visible: true },
      { id: "interest", name: "", description: "", visible: true },
      { id: "target", name: "", description: "", visible: true },
    ],
    splitMessages: false,
    typingEmulation: true,
    messageAccumulation: false,
    historyAccumulation: true,
    privateNote: "",
  };
}
