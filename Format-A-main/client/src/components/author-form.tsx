import { useState } from "react";
import { EnhancedButton } from "@/components/ui/enhanced-button";
import { EnhancedCard } from "@/components/ui/enhanced-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, X, ChevronDown, ChevronRight, User, Sparkles, Edit3 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Author, CustomField } from "@shared/schema";

interface AuthorFormProps {
  authors: Author[];
  onUpdate: (authors: Author[]) => void;
}

export default function AuthorForm({ authors, onUpdate }: AuthorFormProps) {
  const addAuthor = () => {
    const newAuthor: Author = {
      id: `author_${Date.now()}`,
      name: "",
      department: "",
      organization: "",
      city: "",
      state: "",
      email: "",
      customFields: []
    };
    onUpdate([...authors, newAuthor]);
  };

  const removeAuthor = (authorId: string) => {
    onUpdate(authors.filter(author => author.id !== authorId));
  };

  const updateAuthor = (authorId: string, field: keyof Author, value: any) => {
    onUpdate(authors.map(author => 
      author.id === authorId ? { ...author, [field]: value } : author
    ));
  };

  const addCustomField = (authorId: string) => {
    const newField: CustomField = {
      id: `field_${Date.now()}`,
      name: "",
      value: ""
    };
    updateAuthor(authorId, "customFields", [
      ...authors.find(a => a.id === authorId)?.customFields || [],
      newField
    ]);
  };

  const removeCustomField = (authorId: string, fieldId: string) => {
    const author = authors.find(a => a.id === authorId);
    if (author) {
      updateAuthor(authorId, "customFields", 
        author.customFields.filter(f => f.id !== fieldId)
      );
    }
  };

  const updateCustomField = (authorId: string, fieldId: string, field: keyof CustomField, value: string) => {
    const author = authors.find(a => a.id === authorId);
    if (author) {
      updateAuthor(authorId, "customFields",
        author.customFields.map(f => 
          f.id === fieldId ? { ...f, [field]: value } : f
        )
      );
    }
  };

  const [expandedAuthors, setExpandedAuthors] = useState<Set<string>>(new Set());

  const toggleAuthor = (authorId: string) => {
    const newExpanded = new Set(expandedAuthors);
    if (newExpanded.has(authorId)) {
      newExpanded.delete(authorId);
    } else {
      newExpanded.add(authorId);
    }
    setExpandedAuthors(newExpanded);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-900">Authors</h2>
          {authors.length > 0 && (
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
              {authors.length} author{authors.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
        
        <EnhancedButton
          variant="default"
          size="default"
          onClick={addAuthor}
          className="flex items-center gap-2 px-6 py-3"
        >
          <Plus className="w-5 h-5" />
          Add Author
        </EnhancedButton>
      </div>

      {/* Authors List */}
      {authors.length === 0 ? (
        <div className="text-center py-12 bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl border-2 border-dashed border-gray-300">
          <div className="max-w-sm mx-auto">
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Sparkles className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No authors yet</h3>
            <p className="text-gray-600 mb-4">Add authors to your IEEE paper to get started.</p>
            <EnhancedButton
              variant="default"
              size="default"
              onClick={addAuthor}
              className="flex items-center gap-2 mx-auto px-6 py-3"
            >
              <Plus className="w-5 h-5" />
              Add First Author
            </EnhancedButton>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {authors.map((author, index) => {
            const isExpanded = expandedAuthors.has(author.id);
            const hasContent = author.name || author.email || author.organization;
            
            return (
              <div key={author.id} className="relative group">
                <EnhancedCard 
                  variant="default" 
                  className="overflow-hidden transition-all duration-200 hover:shadow-lg"
                >
                  {/* Author Header */}
                  <div className="bg-gradient-to-r from-purple-50 to-white border-b border-purple-200 p-4 border-l-4 border-l-purple-600">
                    <div className="flex items-center justify-between">
                      <div 
                        className="flex items-center gap-3 flex-1 cursor-pointer hover:bg-purple-50/50 -m-2 p-2 rounded transition-colors"
                        onClick={() => toggleAuthor(author.id)}
                      >
                        <div className="h-8 w-8 flex items-center justify-center">
                          {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                            {index + 1}
                          </span>
                          
                          {author.name && (
                            <h3 className="font-semibold text-gray-900 text-lg flex items-center gap-2">
                              <User className="w-4 h-4" />
                              {author.name}
                            </h3>
                          )}
                          
                          {!author.name && (
                            <span className="text-gray-400 italic">Untitled Author</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Content indicators */}
                        {hasContent && !isExpanded && (
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            {author.organization && (
                              <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
                                {author.organization}
                              </span>
                            )}
                          </div>
                        )}

                        <EnhancedButton
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeAuthor(author.id);
                          }}
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4" />
                        </EnhancedButton>
                      </div>
                    </div>
                  </div>

                  {/* Author Content - Only when expanded */}
                  {isExpanded && (
                    <div className="p-6 space-y-6 bg-gradient-to-br from-white to-purple-50/20">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Name *</Label>
                          <Input
                            value={author.name}
                            onChange={(e) => updateAuthor(author.id, "name", e.target.value)}
                            placeholder="Author Name"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Email</Label>
                          <Input
                            type="email"
                            value={author.email || ""}
                            onChange={(e) => updateAuthor(author.id, "email", e.target.value)}
                            placeholder="email@example.com"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Department</Label>
                          <Input
                            value={author.department || ""}
                            onChange={(e) => updateAuthor(author.id, "department", e.target.value)}
                            placeholder="Department"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Organization</Label>
                          <Input
                            value={author.organization || ""}
                            onChange={(e) => updateAuthor(author.id, "organization", e.target.value)}
                            placeholder="Organization"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">City</Label>
                          <Input
                            value={author.city || ""}
                            onChange={(e) => updateAuthor(author.id, "city", e.target.value)}
                            placeholder="City"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">State</Label>
                          <Input
                            value={author.state || ""}
                            onChange={(e) => updateAuthor(author.id, "state", e.target.value)}
                            placeholder="State"
                            className="mt-1"
                          />
                        </div>
                      </div>

                      {/* Custom Fields */}
                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-sm font-semibold text-purple-900">Custom Fields</span>
                          <EnhancedButton
                            onClick={() => addCustomField(author.id)}
                            variant="outline"
                            size="sm"
                            className="flex items-center gap-2"
                          >
                            <Plus className="w-4 h-4" />
                            Add Field
                          </EnhancedButton>
                        </div>
                        {author.customFields.length > 0 ? (
                          <div className="space-y-2">
                            {author.customFields.map((field) => (
                              <div key={field.id} className="flex gap-2">
                                <Input
                                  placeholder="Field name"
                                  value={field.name}
                                  onChange={(e) => updateCustomField(author.id, field.id, "name", e.target.value)}
                                  className="flex-1"
                                />
                                <Input
                                  placeholder="Field value"
                                  value={field.value}
                                  onChange={(e) => updateCustomField(author.id, field.id, "value", e.target.value)}
                                  className="flex-1"
                                />
                                <EnhancedButton
                                  onClick={() => removeCustomField(author.id, field.id)}
                                  variant="ghost"
                                  size="sm"
                                  className="h-10 w-10 p-0 text-red-600 hover:text-red-700"
                                >
                                  <X className="w-4 h-4" />
                                </EnhancedButton>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500 italic">No custom fields added</p>
                        )}
                      </div>
                    </div>
                  )}
                </EnhancedCard>
              </div>
            );
          })}
        </div>
      )}

      {/* Help Text */}
      {authors.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 rounded-full p-2 flex-shrink-0">
              <Sparkles className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">✨ Pro Tips</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• List authors in the order they should appear in the paper</li>
                <li>• Include complete affiliation information for IEEE formatting</li>
                <li>• Use custom fields for additional metadata like ORCID IDs</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
