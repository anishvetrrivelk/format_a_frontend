import { EnhancedButton } from "@/components/ui/enhanced-button";
import { EnhancedCard } from "@/components/ui/enhanced-card";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Plus, FileText, List, ChevronDown, ChevronRight, Sparkles, BookOpen } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { Reference } from "@shared/schema";

interface ReferenceFormProps {
  references: Reference[];
  onUpdate: (references: Reference[]) => void;
}

export default function ReferenceForm({ references, onUpdate }: ReferenceFormProps) {
  const [bulkText, setBulkText] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [expandedReferences, setExpandedReferences] = useState<Set<string>>(new Set());

  const toggleReference = (referenceId: string) => {
    const newExpanded = new Set(expandedReferences);
    if (newExpanded.has(referenceId)) {
      newExpanded.delete(referenceId);
    } else {
      newExpanded.add(referenceId);
    }
    setExpandedReferences(newExpanded);
  };

  const addReference = () => {
    const newReference: Reference = {
      id: `reference_${Date.now()}`,
      text: "",
      order: references.length
    };
    onUpdate([...references, newReference]);
  };

  const removeReference = (referenceId: string) => {
    onUpdate(references.filter(reference => reference.id !== referenceId));
  };

  const updateReference = (referenceId: string, text: string) => {
    onUpdate(references.map(reference => 
      reference.id === referenceId ? { ...reference, text } : reference
    ));
  };

  const processBulkReferences = () => {
    if (!bulkText.trim()) return;

    // Split by lines and filter out empty lines
    const lines = bulkText.split('\n').filter(line => line.trim());
    
    // Parse references - look for numbered references like [1], [2], etc.
    const parsedReferences: Reference[] = [];
    let currentReference = "";
    
    for (const line of lines) {
      const trimmedLine = line.trim();
      
      // Check if line starts with a reference number like [1], [2], etc.
      const numberMatch = trimmedLine.match(/^\[\d+\]\s*(.*)$/);
      
      if (numberMatch) {
        // If we have a previous reference, save it
        if (currentReference.trim()) {
          parsedReferences.push({
            id: `reference_${Date.now()}_${parsedReferences.length}`,
            text: currentReference.trim(),
            order: parsedReferences.length
          });
        }
        // Start new reference
        currentReference = numberMatch[1];
      } else if (trimmedLine) {
        // Continue current reference (multi-line reference)
        currentReference += " " + trimmedLine;
      }
    }
    
    // Add the last reference if it exists
    if (currentReference.trim()) {
      parsedReferences.push({
        id: `reference_${Date.now()}_${parsedReferences.length}`,
        text: currentReference.trim(),
        order: parsedReferences.length
      });
    }

    // If no numbered references found, treat each non-empty line as a reference
    if (parsedReferences.length === 0) {
      lines.forEach((line, index) => {
        if (line.trim()) {
          parsedReferences.push({
            id: `reference_${Date.now()}_${index}`,
            text: line.trim(),
            order: index
          });
        }
      });
    }

    // Add to existing references
    const updatedReferences = [...references, ...parsedReferences];
    onUpdate(updatedReferences);
    
    // Clear the bulk text and close dialog
    setBulkText("");
    setIsDialogOpen(false);
  };

  const clearAllReferences = () => {
    onUpdate([]);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-900">References</h2>
          {references.length > 0 && (
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
              {references.length} reference{references.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
        
        <div className="flex gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <EnhancedButton variant="outline" size="default" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Bulk Add
              </EnhancedButton>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add References in Bulk</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="bulk-references">
                    Paste your references below (one per line or with numbers)
                  </Label>
                  <div className="text-sm text-gray-600 mt-1 mb-2">
                    <p><strong>Option 1:</strong> Number each reference yourself:</p>
                    <p className="font-mono text-xs bg-gray-100 p-2 rounded">
                      [1] A. Smith, "Paper Title," Journal Name, vol. 1, pp. 1-10, 2021.<br/>
                      [2] B. Johnson, "Another Paper," Conference, pp. 20-30, 2022.
                    </p>
                    <p className="mt-2"><strong>Option 2:</strong> One reference per line (auto-numbered):</p>
                    <p className="font-mono text-xs bg-gray-100 p-2 rounded">
                      A. Smith, "Paper Title," Journal Name, vol. 1, pp. 1-10, 2021.<br/>
                      B. Johnson, "Another Paper," Conference, pp. 20-30, 2022.
                    </p>
                  </div>
                  <Textarea
                    id="bulk-references"
                    rows={12}
                    placeholder="Paste your references here...

Example with numbering:
[1] A. Smith, &quot;Paper Title,&quot; Journal Name, vol. 1, pp. 1-10, 2021.
[2] B. Johnson, &quot;Another Paper,&quot; Conference, pp. 20-30, 2022.

Or one per line:
A. Smith, &quot;Paper Title,&quot; Journal Name, vol. 1, pp. 1-10, 2021.
B. Johnson, &quot;Another Paper,&quot; Conference, pp. 20-30, 2022."
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <EnhancedButton
                    variant="outline"
                    onClick={() => {
                      setBulkText("");
                      setIsDialogOpen(false);
                    }}
                  >
                    Cancel
                  </EnhancedButton>
                  <EnhancedButton onClick={processBulkReferences} disabled={!bulkText.trim()}>
                    Add References
                  </EnhancedButton>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <EnhancedButton
            variant="default"
            size="default"
            onClick={addReference}
            className="flex items-center gap-2 px-6 py-3"
          >
            <Plus className="w-5 h-5" />
            Add One
          </EnhancedButton>
          {references.length > 0 && (
            <EnhancedButton 
              onClick={clearAllReferences} 
              variant="outline" 
              size="default" 
              className="text-red-600 hover:text-red-700 flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </EnhancedButton>
          )}
        </div>
      </div>

      {/* References List */}
      {references.length === 0 ? (
        <div className="text-center py-12 bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl border-2 border-dashed border-gray-300">
          <div className="max-w-sm mx-auto">
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Sparkles className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No references yet</h3>
            <p className="text-gray-600 mb-4">Add references to cite sources in your IEEE paper.</p>
            <div className="flex gap-2 justify-center">
              <EnhancedButton
                variant="default"
                size="default"
                onClick={addReference}
                className="flex items-center gap-2 px-6 py-3"
              >
                <Plus className="w-5 h-5" />
                Add First Reference
              </EnhancedButton>
              <EnhancedButton
                variant="outline"
                size="default"
                onClick={() => setIsDialogOpen(true)}
                className="flex items-center gap-2 px-6 py-3"
              >
                <FileText className="w-5 h-5" />
                Bulk Add
              </EnhancedButton>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {references.map((reference, index) => {
            const isExpanded = expandedReferences.has(reference.id);
            const hasContent = reference.text && reference.text.trim().length > 0;
            const previewText = hasContent 
              ? reference.text.substring(0, 80) + (reference.text.length > 80 ? '...' : '')
              : 'Empty reference';
            
            return (
              <div key={reference.id} className="relative group">
                <EnhancedCard 
                  variant="default" 
                  className="overflow-hidden transition-all duration-200 hover:shadow-lg"
                >
                  {/* Reference Header */}
                  <div className="bg-gradient-to-r from-purple-50 to-white border-b border-purple-200 p-4 border-l-4 border-l-purple-600">
                    <div className="flex items-center justify-between">
                      <div 
                        className="flex items-center gap-3 flex-1 cursor-pointer hover:bg-purple-50/50 -m-2 p-2 rounded transition-colors"
                        onClick={() => toggleReference(reference.id)}
                      >
                        <div className="h-8 w-8 flex items-center justify-center">
                          {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                        </div>
                        
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium flex-shrink-0">
                            [{index + 1}]
                          </span>
                          
                          {!isExpanded && (
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <BookOpen className="w-4 h-4 flex-shrink-0 text-gray-500" />
                              <span className={cn(
                                "text-sm truncate",
                                hasContent ? "text-gray-700" : "text-gray-400 italic"
                              )}>
                                {previewText}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <EnhancedButton
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeReference(reference.id);
                          }}
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4" />
                        </EnhancedButton>
                      </div>
                    </div>
                  </div>

                  {/* Reference Content - Only when expanded */}
                  {isExpanded && (
                    <div className="p-6 bg-gradient-to-br from-white to-purple-50/20">
                      <Label className="text-sm font-medium text-gray-700 mb-2 block">
                        Reference Text (IEEE Format)
                      </Label>
                      <Textarea
                        rows={4}
                        placeholder="IEEE format reference (e.g., A. Smith and B. Johnson, &quot;Title,&quot; Journal Name, vol. 1, no. 1, pp. 1-10, Jan. 2021.)"
                        value={reference.text}
                        onChange={(e) => updateReference(reference.id, e.target.value)}
                        className="font-mono text-sm"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        Follow IEEE citation format for consistency
                      </p>
                    </div>
                  )}
                </EnhancedCard>
              </div>
            );
          })}
        </div>
      )}

      {/* Help Text */}
      {references.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 rounded-full p-2 flex-shrink-0">
              <Sparkles className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">✨ Pro Tips</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Use IEEE citation format for all references</li>
                <li>• References are automatically numbered in order</li>
                <li>• Use "Bulk Add" to paste multiple references at once</li>
                <li>• Click on a reference to expand and edit it</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
