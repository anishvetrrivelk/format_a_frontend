import React, { useState, useRef } from 'react';
import { Plus, Trash2, Image as ImageIcon, Table, Calculator, Link2, BookOpen, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import RichTextEditor from '@/components/rich-text-editor';
import FileUpload from '@/components/file-upload';
import TableBlockEditor from '@/components/table-block-editor';
import LaTeXEquationEditor from '@/components/latex-equation-editor';
import type { Section, ContentBlock as ContentBlockType, Reference } from '@shared/schema';

interface ResearchWriterSectionFormProps {
  sections: Section[];
  onUpdate: (sections: Section[]) => void;
  references?: Reference[];
  className?: string;
}

// Cross-Reference Modal Component
interface CrossRefModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (ref: string) => void;
  type: 'figure' | 'table' | 'equation';
  items: Array<{ id: string; caption?: string; number: number }>;
}

const CrossRefModal: React.FC<CrossRefModalProps> = ({ isOpen, onClose, onSelect, type, items }) => {
  if (!isOpen) return null;

  const typeLabel = type.charAt(0).toUpperCase() + type.slice(1);
  const emoji = type === 'figure' ? '📷' : type === 'table' ? '📊' : '🔢';
  const colorClass = type === 'figure' ? 'blue' : type === 'table' ? 'purple' : 'orange';
  
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn" onClick={onClose}>
      <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 shadow-2xl transform animate-slideUp" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span className="text-2xl">{emoji}</span>
            Insert {typeLabel} Reference
          </h3>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-2 transition-all"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">
          Click on a {type} below to insert its reference at your cursor position
        </p>
        
        {items.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-4xl mb-3">{emoji}</div>
            <p className="text-gray-700 font-medium mb-2">No {type}s found</p>
            <p className="text-sm text-gray-500">
              Add a {type} to your document first, then you can reference it here.
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(`${typeLabel} ${item.number}`);
                  onClose();
                }}
                className={`w-full text-left p-4 border-2 border-${colorClass}-200 rounded-lg hover:bg-${colorClass}-50 hover:border-${colorClass}-400 hover:shadow-md transition-all group`}
              >
                <div className={`font-bold text-${colorClass}-600 text-lg mb-1 group-hover:text-${colorClass}-700`}>
                  {emoji} {typeLabel} {item.number}
                </div>
                {item.caption && (
                  <div className="text-sm text-gray-600 line-clamp-2">{item.caption}</div>
                )}
                <div className="text-xs text-gray-400 mt-2">Click to insert reference</div>
              </button>
            ))}
          </div>
        )}
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            💡 Tip: The reference will be inserted where your cursor is in the text editor
          </p>
        </div>
      </div>
    </div>
  );
};

export default function ResearchWriterSectionForm({
  sections,
  onUpdate,
  references = [],
  className
}: ResearchWriterSectionFormProps) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const addSection = () => {
    const newSection: Section = {
      id: `section_${Date.now()}_${Math.random()}`,
      title: '',
      contentBlocks: [],
      subsections: [],
      order: sections.length,
    };
    onUpdate([...sections, newSection]);
    setCurrentSectionIndex(sections.length);
    scrollToTop();
  };
  
  const previousSection = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
      scrollToTop();
    }
  };
  
  const nextSection = () => {
    if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
      scrollToTop();
    }
  };

  const updateSection = (sectionId: string, updates: Partial<Section>) => {
    onUpdate(
      sections.map(section =>
        section.id === sectionId ? { ...section, ...updates } : section
      )
    );
  };

  const deleteSection = (sectionId: string) => {
    onUpdate(sections.filter(section => section.id !== sectionId));
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentSection = sections[currentSectionIndex];
  const totalSections = sections.length;
  const progressPercentage = totalSections > 0 ? ((currentSectionIndex + 1) / totalSections) * 100 : 0;

  return (
    <>
      <div ref={containerRef} className={cn('space-y-1 max-w-full', className)}>
        {/* Clean Header */}
        <div className="bg-white rounded-[20px] p-5 border border-gray-200 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <span className="text-2xl">✍️</span>
                Write Your Research Paper
              </h2>
              {sections.length > 0 && (
                <p className="text-gray-500 text-sm mt-1">
                  {sections.length} {sections.length === 1 ? 'section' : 'sections'}
                </p>
              )}
            </div>
            
            <Button 
              onClick={addSection} 
              className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 h-auto text-sm font-medium shadow-md hover:shadow-lg transition-all rounded-[10px]"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Section
            </Button>
          </div>
        </div>

        {/* Simple Navigation - No Border */}
        {sections.length > 0 ? (
          <>
            <div className="bg-gray-50 rounded-[10px] p-1">
              <div className="flex items-center justify-between gap-3">
                <Button
                  onClick={previousSection}
                  disabled={currentSectionIndex === 0}
                  variant="outline"
                  size="sm"
                  className="px-3 py-1.5 text-xs font-medium disabled:opacity-50 hover:bg-gray-100 hover:border-gray-400 transition-all"
                >
                  ← Prev
                </Button>
                
                <div className="flex-1 text-center">
                  <div className="text-xs font-semibold text-gray-700 mb-1.5">
                    Section {currentSectionIndex + 1} of {totalSections}
                  </div>
                  <div className="w-full max-w-md mx-auto h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gray-400 transition-all duration-500 rounded-full"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>
                
                <Button
                  onClick={nextSection}
                  disabled={currentSectionIndex === totalSections - 1}
                  variant="outline"
                  size="sm"
                  className="px-3 py-1.5 text-xs font-medium disabled:opacity-50 hover:bg-gray-100 hover:border-gray-400 transition-all"
                >
                  Next →
                </Button>
              </div>
            </div>

            {/* Current Section */}
            {currentSection && (
              <div className="scroll-mt-10 animate-fadeIn">
                <SectionEditor
                  section={currentSection}
                  index={currentSectionIndex}
                  onUpdate={(updates) => updateSection(currentSection.id, updates)}
                  onDelete={() => {
                    deleteSection(currentSection.id);
                    if (currentSectionIndex >= sections.length - 1 && currentSectionIndex > 0) {
                      setCurrentSectionIndex(currentSectionIndex - 1);
                    }
                  }}
                  allSections={sections}
                  references={references}
                />
              </div>
            )}

            {/* Bottom Navigation */}
            <div className="bg-white rounded-[20px] p-4 border border-gray-200 shadow-md">
              <div className="flex items-center justify-between gap-3">
                <Button
                  onClick={previousSection}
                  disabled={currentSectionIndex === 0}
                  variant="outline"
                  size="sm"
                  className="px-3 py-1.5 text-xs font-medium disabled:opacity-50 hover:bg-gray-100 hover:border-gray-400 transition-all"
                >
                  ← Prev
                </Button>
                
                <Button 
                  onClick={addSection} 
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-xs font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add Section
                </Button>
                
                <Button
                  onClick={nextSection}
                  disabled={currentSectionIndex === totalSections - 1}
                  variant="outline"
                  size="sm"
                  className="px-3 py-1.5 text-xs font-medium disabled:opacity-50 hover:bg-gray-100 hover:border-gray-400 transition-all"
                >
                  Next →
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-[20px] border-2 border-dashed border-gray-300 shadow-lg">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Start Writing Your Paper</h3>
            <p className="text-sm text-gray-600 mb-6 max-w-xl mx-auto">
              Create sections like Introduction, Methodology, Results, and Conclusion to build your research paper.
            </p>
            <Button 
              onClick={addSection} 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm font-semibold shadow-md hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4 mr-1" />
              Create First Section
            </Button>
          </div>
        )}
      </div>
    </>
  );
}

// Citation Modal Component
interface CitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (citation: string) => void;
  references: Reference[];
}

const CitationModal: React.FC<CitationModalProps> = ({ isOpen, onClose, onSelect, references }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  if (!isOpen) return null;

  const filteredRefs = references.filter(ref =>
    ref.text?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn" onClick={onClose}>
      <div className="bg-white rounded-xl p-6 max-w-3xl w-full mx-4 shadow-2xl max-h-[85vh] overflow-hidden flex flex-col transform animate-slideUp" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span className="text-2xl">📚</span>
            Insert Citation
          </h3>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-2 transition-all"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">
          Search and select a reference to insert its citation (e.g., [1], [2]) at your cursor position
        </p>
        
        <div className="relative mb-4">
          <Input
            placeholder="🔍 Search references by title, author, or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-4 pr-10 h-12 text-base border-2 border-purple-200 focus:border-purple-400"
            autoFocus
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        
        {filteredRefs.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-5xl mb-4">📚</div>
            {references.length === 0 ? (
              <>
                <p className="text-gray-700 font-medium mb-2">No references found</p>
                <p className="text-sm text-gray-500 mb-4">
                  Add references in the <strong>References tab</strong> first, then you can cite them here.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto text-left">
                  <p className="text-sm text-blue-800">
                    <strong>💡 Tip:</strong> Go to the References tab and add your bibliography entries. Then come back here to cite them!
                  </p>
                </div>
              </>
            ) : (
              <>
                <p className="text-gray-700 font-medium mb-2">No matching references</p>
                <p className="text-sm text-gray-500">
                  Try a different search term or clear the search to see all references
                </p>
              </>
            )}
          </div>
        ) : (
          <>
            <div className="text-xs text-gray-500 mb-2 flex items-center justify-between">
              <span>Found {filteredRefs.length} {filteredRefs.length === 1 ? 'reference' : 'references'}</span>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-purple-600 hover:text-purple-700 font-medium"
                >
                  Clear search
                </button>
              )}
            </div>
            <div className="space-y-2 overflow-y-auto flex-1 pr-2">
              {filteredRefs.map((ref, index) => (
                <button
                  key={ref.id}
                  onClick={() => {
                    onSelect(`[${index + 1}]`);
                    onClose();
                  }}
                  className="w-full text-left p-4 border-2 border-purple-200 rounded-lg hover:bg-purple-50 hover:border-purple-400 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-100 text-purple-700 font-bold px-3 py-1 rounded-[10px] text-sm flex-shrink-0 group-hover:bg-purple-200">
                      [{index + 1}]
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-gray-900 leading-relaxed">{ref.text}</div>
                      <div className="text-xs text-gray-400 mt-2">Click to insert citation</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            💡 Tip: The citation number [1], [2], etc. will be inserted where your cursor is in the text editor
          </p>
        </div>
      </div>
    </div>
  );
};

// Inline Content Component
interface InlineContentProps {
  block: ContentBlockType;
  onUpdate: (updates: Partial<ContentBlockType>) => void;
  onRemove: () => void;
}

const InlineContent: React.FC<InlineContentProps> = ({ block, onUpdate, onRemove }) => {
  if (block.type === 'text') {
    return (
      <div className="p-1 bg-gray-50 rounded-[10px]">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-gray-900 font-bold text-xs">
            <span className="text-base">📝</span>
            <span>Additional Text</span>
          </div>
          <Button 
            onClick={onRemove} 
            variant="ghost" 
            size="sm" 
            className="text-red-600 hover:text-red-700 hover:bg-red-50 p-0.5 rounded-sm transition-all h-5 w-5"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
        <RichTextEditor
          value={block.content || ""}
          onChange={(content) => onUpdate({ content })}
          placeholder="Write additional text here..."
          rows={15}
          className="min-h-[300px] text-base leading-relaxed rounded-sm border-0 bg-white"
        />
      </div>
    );
  }

  if (block.type === 'image') {
    return (
      <div className="p-1 bg-blue-50 rounded-[10px]">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-blue-900 font-bold text-xs">
            <span className="text-base">🖼️</span>
            <span>Image</span>
          </div>
          <Button 
            onClick={onRemove} 
            variant="ghost" 
            size="sm" 
            className="text-red-600 hover:text-red-700 hover:bg-red-50 p-0.5 rounded-sm transition-all h-5 w-5"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
        <FileUpload
          onFileSelect={(file, base64) => {
            onUpdate({ 
              imageId: `img_${Date.now()}`,
              data: base64.split(',')[1],
              fileName: file.name,
              caption: block.caption || "",
              size: block.size || "medium"
            });
          }}
          onClear={() => {
            onUpdate({ imageId: undefined, data: undefined, fileName: undefined });
          }}
          accept="image/*"
          maxSize={10 * 1024 * 1024}
          currentFile={block.imageId ? { 
            name: block.fileName || 'Uploaded Image',
            preview: block.data ? `data:image/png;base64,${block.data}` : undefined 
          } : undefined}
          compact={true}
        />
        {block.imageId && (
          <div className="mt-1.5 space-y-1.5">
            <Input 
              placeholder="Image caption" 
              value={block.caption || ""} 
              onChange={(e) => onUpdate({ caption: e.target.value })} 
              className="text-xs font-medium border-0 bg-white rounded-sm"
            />
            <select 
              className="w-full px-2 py-1.5 border-0 bg-white rounded-sm text-xs font-medium focus:ring-1 focus:ring-blue-400 focus:outline-none transition-all" 
              value={block.size || "medium"} 
              onChange={(e) => onUpdate({ size: e.target.value as any })}
            >
              <option value="extra-small">Extra Small (1.0")</option>
              <option value="small">Small (1.5")</option>
              <option value="medium">Medium (2.0")</option>
              <option value="large">Large (2.5")</option>
              <option value="extra-large">Extra Large (3.0")</option>
            </select>
          </div>
        )}
      </div>
    );
  }

  if (block.type === 'table') {
    return (
      <div className="p-1 bg-purple-50 rounded-[10px]">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-purple-900 font-bold text-xs">
            <span className="text-base">📊</span>
            <span>Table</span>
          </div>
          <Button 
            onClick={onRemove} 
            variant="ghost" 
            size="sm" 
            className="text-red-600 hover:text-red-700 hover:bg-red-50 p-0.5 rounded-sm transition-all h-5 w-5"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
        <TableBlockEditor block={block} onUpdate={onUpdate} />
      </div>
    );
  }

  if (block.type === 'equation') {
    return (
      <div className="p-1 bg-orange-50 rounded-[10px]">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-orange-900 font-bold text-xs">
            <span className="text-base">🔢</span>
            <span>Equation {block.equationNumber ? `(${block.equationNumber})` : ''}</span>
          </div>
          <Button 
            onClick={onRemove} 
            variant="ghost" 
            size="sm" 
            className="text-red-600 hover:text-red-700 hover:bg-red-50 p-0.5 rounded-sm transition-all h-5 w-5"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
        <LaTeXEquationEditor value={block.content || ""} onChange={(content) => onUpdate({ content })} equationNumber={block.equationNumber} />
      </div>
    );
  }

  return null;
};

// Section Editor Component
interface SectionEditorProps {
  section: Section;
  index: number;
  onUpdate: (updates: Partial<Section>) => void;
  onDelete: () => void;
  allSections: Section[];
  references: Reference[];
}

const SectionEditor: React.FC<SectionEditorProps> = ({ section, index, onUpdate, onDelete, allSections, references }) => {
  const [showCrossRefModal, setShowCrossRefModal] = useState(false);
  const [showCitationModal, setShowCitationModal] = useState(false);
  const [crossRefType, setCrossRefType] = useState<'figure' | 'table' | 'equation'>('figure');
  const [subsectionsCollapsed, setSubsectionsCollapsed] = useState(false);
  
  const contentBlocks = section.contentBlocks || [];
  const textBlocks = contentBlocks.filter(b => b.type === 'text');
  const textBlock = textBlocks[0]; // First text block is the main one
  const additionalTextBlocks = textBlocks.slice(1); // Additional text blocks
  const otherBlocks = contentBlocks.filter(b => b.type !== 'text');
  const subsections = section.subsections || [];

  // Count words
  const wordCount = (textBlock?.content || '').trim().split(/\s+/).filter(w => w.length > 0).length;

  // Get all figures, tables, equations from all sections
  const getAllItems = (type: 'figure' | 'table' | 'equation') => {
    const blockType: 'image' | 'table' | 'equation' = type === 'figure' ? 'image' : type;
    const items: Array<{ id: string; caption?: string; number: number }> = [];
    let counter = 1;
    
    allSections.forEach(sec => {
      (sec.contentBlocks || []).forEach(block => {
        if (block.type === blockType) {
          items.push({
            id: block.id,
            caption: block.caption || block.content?.substring(0, 50),
            number: counter++
          });
        }
      });
    });
    
    return items;
  };

  // Insert text at end of content (since we can't easily access cursor in contentEditable)
  const insertAtCursor = (text: string) => {
    const currentText = textBlock?.content || '';
    const newText = currentText + (currentText ? ' ' : '') + text;
    updateTextContent(newText);
  };

  const addContentBlock = (type: ContentBlockType['type']) => {
    let equationNumber: number | undefined;
    if (type === 'equation') {
      const existingEquations = contentBlocks.filter(b => b.type === 'equation').length;
      equationNumber = existingEquations + 1;
    }

    const newBlock: ContentBlockType = {
      id: `block_${Date.now()}_${Math.random()}`,
      type,
      content: '',
      order: contentBlocks.length,
      ...(equationNumber !== undefined && { equationNumber })
    };

    onUpdate({ contentBlocks: [...contentBlocks, newBlock] });
  };

  const updateContentBlock = (blockId: string, updates: Partial<ContentBlockType>) => {
    onUpdate({
      contentBlocks: contentBlocks.map(block =>
        block.id === blockId ? { ...block, ...updates } : block
      )
    });
  };

  const removeContentBlock = (blockId: string) => {
    const updatedBlocks = contentBlocks.filter(block => block.id !== blockId);
    let equationCounter = 1;
    const renumberedBlocks = updatedBlocks.map(block => {
      if (block.type === 'equation') {
        return { ...block, equationNumber: equationCounter++ };
      }
      return block;
    });
    onUpdate({ contentBlocks: renumberedBlocks });
  };

  const updateTextContent = (content: string) => {
    if (textBlock) {
      updateContentBlock(textBlock.id, { content });
    } else {
      const newTextBlock: ContentBlockType = {
        id: `block_${Date.now()}_${Math.random()}`,
        type: 'text',
        content,
        order: 0
      };
      onUpdate({ contentBlocks: [newTextBlock, ...contentBlocks] });
    }
  };

  const addSubsection = () => {
    const newSubsection = {
      id: `subsection_${Date.now()}_${Math.random()}`,
      title: '',
      content: '',
      order: subsections.length,
      level: 1
    };
    onUpdate({ subsections: [...subsections, newSubsection] });
  };

  const updateSubsection = (subId: string, updates: any) => {
    onUpdate({
      subsections: subsections.map(sub => sub.id === subId ? { ...sub, ...updates } : sub)
    });
  };

  const deleteSubsection = (subId: string) => {
    // Also delete all children of this subsection
    const toDelete = new Set([subId]);
    const findChildren = (parentId: string) => {
      subsections.forEach(sub => {
        if (sub.parentId === parentId) {
          toDelete.add(sub.id);
          findChildren(sub.id);
        }
      });
    };
    findChildren(subId);
    onUpdate({ subsections: subsections.filter(sub => !toDelete.has(sub.id)) });
  };

  const addNestedSubsection = (parentId: string) => {
    const parent = subsections.find(s => s.id === parentId);
    const parentLevel = parent?.level || 1;
    const newSubsection = {
      id: `subsection_${Date.now()}_${Math.random()}`,
      title: '',
      content: '',
      order: subsections.length,
      level: parentLevel + 1,
      parentId: parentId
    };
    onUpdate({ subsections: [...subsections, newSubsection] });
  };

  const addSiblingSubsection = (siblingId: string) => {
    const sibling = subsections.find(s => s.id === siblingId);
    const newSubsection = {
      id: `subsection_${Date.now()}_${Math.random()}`,
      title: '',
      content: '',
      order: subsections.length,
      level: sibling?.level || 1,
      parentId: sibling?.parentId // Same parent as sibling
    };
    onUpdate({ subsections: [...subsections, newSubsection] });
  };

  // Nested numbering (1.1, 1.1.1, 1.1.2, 1.2, etc.)
  const getSubsectionNumber = (sub: any, sectionIndex: number): string => {
    const buildNumber = (s: any): string => {
      if (!s.parentId) {
        // Top-level subsection
        const topLevelSubs = subsections.filter(sub => !sub.parentId);
        const idx = topLevelSubs.findIndex(sub => sub.id === s.id);
        return `${sectionIndex + 1}.${idx + 1}`;
      } else {
        // Nested subsection
        const parent = subsections.find(sub => sub.id === s.parentId);
        if (!parent) return `${sectionIndex + 1}.?`;
        const parentNumber = buildNumber(parent);
        const siblings = subsections.filter(sub => sub.parentId === s.parentId);
        const idx = siblings.findIndex(sub => sub.id === s.id);
        return `${parentNumber}.${idx + 1}`;
      }
    };
    return buildNumber(sub);
  };

  // Nested subsection rendering
  const renderSubsection = (sub: any, subIdx: number, sectionIndex: number, depth: number = 0): React.ReactNode => {
    const subsectionNumber = getSubsectionNumber(sub, sectionIndex);
    const children = subsections.filter(s => s.parentId === sub.id);
    const indentClass = depth > 0 ? `ml-${Math.min(depth * 6, 12)}` : '';

    return (
      <div key={sub.id} className={indentClass}>
        <div className="bg-white rounded-[10px] p-1 mb-0.5 hover:bg-gray-50 transition-all border border-gray-200">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-xs font-bold text-gray-700 bg-gray-200 px-1.5 py-0.5 rounded-sm">
              {subsectionNumber}
            </span>
            <Input
              value={sub.title}
              onChange={(e) => updateSubsection(sub.id, { title: e.target.value })}
              placeholder="Subsection title"
              className="flex-1 text-xs font-bold border-0 bg-gray-50 focus:bg-white focus:ring-1 focus:ring-gray-300 rounded-sm"
            />
            <Button 
              onClick={() => addSiblingSubsection(sub.id)} 
              variant="outline" 
              size="sm"
              className="px-1.5 py-0.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-sm transition-all h-6"
              title="Add sibling subsection at same level"
            >
              <Plus className="w-3 h-3 mr-0.5" />
              Sibling
            </Button>
            <Button 
              onClick={() => addNestedSubsection(sub.id)} 
              variant="outline" 
              size="sm"
              className="px-1.5 py-0.5 text-xs font-medium text-green-600 hover:bg-green-50 rounded-sm transition-all h-6"
              title="Add nested subsection (child)"
            >
              <Plus className="w-3 h-3 mr-0.5" />
              Child
            </Button>
            <Button 
              onClick={() => deleteSubsection(sub.id)} 
              variant="outline" 
              size="sm" 
              className="p-0.5 text-red-600 hover:bg-red-50 rounded-sm transition-all h-6 w-6"
              title="Delete subsection"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
          <RichTextEditor
            value={sub.content}
            onChange={(content) => updateSubsection(sub.id, { content })}
            placeholder="Write subsection content..."
            rows={40}
            className="min-h-[800px] text-base leading-relaxed"
          />
        </div>
        
        {/* Render nested children */}
        {children.length > 0 && (
          <div className="ml-8 space-y-1">
            {children.map((child, childIdx) => 
              renderSubsection(child, childIdx, sectionIndex, depth + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="bg-white rounded-[20px] shadow-lg overflow-hidden border border-gray-200">
        {/* Compact Section Header */}
        <div className="bg-white border-b border-gray-200 p-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-[10px] font-bold text-sm shadow-md flex-shrink-0">
              {index + 1}
            </div>
            <Input
              value={section.title}
              onChange={(e) => onUpdate({ title: e.target.value })}
              placeholder="Section Title (e.g., Introduction, Methodology, Results...)"
              className="flex-1 text-base font-semibold border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all py-2 px-3 rounded-[10px]"
            />
            <Button 
              onClick={onDelete} 
              variant="ghost" 
              size="sm" 
              className="text-gray-500 hover:text-red-600 hover:bg-red-50 p-2 rounded-[10px] transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Section Body */}
        <div className="p-4">
          <div className="space-y-3">
            {/* Text Editor - Full Width */}
            <div className="w-full">
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                  <span className="text-base">✍️</span>
                  Write your content
                </label>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  {wordCount} words
                </span>
              </div>
              
              <RichTextEditor
                value={textBlock?.content || ""}
                onChange={(content) => updateTextContent(content)}
                placeholder="Start writing your content here... Write naturally and use the emoji buttons above to insert references. Use the formatting toolbar for bold, italic, underline, lists, and alignment."
                rows={45}
                className="min-h-[900px] text-lg leading-relaxed rounded-[10px] border-0 focus-within:ring-1 focus-within:ring-purple-400 transition-all w-full bg-gray-50"
              />
            </div>

            {/* Inline Content Blocks */}
            {[...additionalTextBlocks, ...otherBlocks].map((block) => (
              <InlineContent
                key={block.id}
                block={block}
                onUpdate={(updates) => updateContentBlock(block.id, updates)}
                onRemove={() => removeContentBlock(block.id)}
              />
            ))}

            {/* Compact Insert Toolbar - No Border */}
            <div className="bg-gray-50 rounded-[10px] p-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                  <span className="text-sm">📎</span>
                  Add:
                </span>
                <Button 
                  onClick={() => addContentBlock('text')} 
                  variant="outline" 
                  size="sm"
                  className="px-2 py-1 text-xs font-medium hover:bg-white hover:shadow-sm transition-all rounded-sm"
                >
                  📝 Text
                </Button>
                <Button 
                  onClick={() => addContentBlock('image')} 
                  variant="outline" 
                  size="sm"
                  className="px-2 py-1 text-xs font-medium hover:bg-blue-50 hover:shadow-sm transition-all rounded-sm"
                >
                  🖼️ Image
                </Button>
                <Button 
                  onClick={() => addContentBlock('table')} 
                  variant="outline" 
                  size="sm"
                  className="px-2 py-1 text-xs font-medium hover:bg-purple-50 hover:shadow-sm transition-all rounded-sm"
                >
                  📊 Table
                </Button>
                <Button 
                  onClick={() => addContentBlock('equation')} 
                  variant="outline" 
                  size="sm"
                  className="px-2 py-1 text-xs font-medium hover:bg-orange-50 hover:shadow-sm transition-all rounded-sm"
                >
                  🔢 Equation
                </Button>
              </div>
            </div>

            {/* Compact Subsections - No Border */}
            <div className="bg-gray-50 rounded-[10px] p-1 border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <button
                  onClick={() => setSubsectionsCollapsed(!subsectionsCollapsed)}
                  className="flex items-center gap-1.5 text-xs font-bold text-gray-900 hover:text-gray-700 transition-colors"
                >
                  <span className={`transform transition-transform text-gray-600 text-sm ${subsectionsCollapsed ? '' : 'rotate-90'}`}>
                    ▶
                  </span>
                  <span className="text-base">📑</span>
                  <span>
                    Subsections {subsections.length > 0 && `(${subsections.length})`}
                  </span>
                </button>
                <Button 
                  onClick={addSubsection} 
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 text-xs font-semibold shadow-sm hover:shadow-md transition-all rounded-sm"
                >
                  <Plus className="w-3 h-3 mr-0.5" />
                  Add
                </Button>
              </div>
              
              {!subsectionsCollapsed && (
                <>
                  {subsections.length === 0 ? (
                    <div className="text-center py-6 bg-white rounded-[10px] border border-dashed border-gray-300">
                      <div className="text-2xl mb-1.5">📑</div>
                      <p className="text-gray-600 text-xs font-medium">
                        No subsections yet. Click "Add" to create one.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {subsections.filter(sub => !sub.parentId).map((sub, subIdx) => 
                        renderSubsection(sub, subIdx, index, 0)
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CrossRefModal
        isOpen={showCrossRefModal}
        onClose={() => setShowCrossRefModal(false)}
        onSelect={(ref) => insertAtCursor(ref)}
        type={crossRefType}
        items={getAllItems(crossRefType)}
      />
      
      <CitationModal
        isOpen={showCitationModal}
        onClose={() => setShowCitationModal(false)}
        onSelect={(citation) => insertAtCursor(citation)}
        references={references}
      />
    </>
  );
};
