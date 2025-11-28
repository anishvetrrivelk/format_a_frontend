import React from 'react';
import styled from 'styled-components';
import { Info, Users, BookOpen, Link } from 'lucide-react';

interface DocumentSectionRadioProps {
  activeTab: 'basic' | 'authors' | 'sections' | 'references';
  onTabChange: (tab: 'basic' | 'authors' | 'sections' | 'references') => void;
}

const DocumentSectionRadio: React.FC<DocumentSectionRadioProps> = ({ activeTab, onTabChange }) => {
  return (
    <StyledWrapper>
      <div className="radio-input">
        <label className="label">
          <input
            type="radio"
            id="tab-basic"
            name="document-tab"
            value="basic"
            checked={activeTab === 'basic'}
            onChange={() => onTabChange('basic')}
          />
          <Info className="icon" size={18} />
          <p className="text">Basic</p>
        </label>
        <label className="label">
          <input
            type="radio"
            id="tab-authors"
            name="document-tab"
            value="authors"
            checked={activeTab === 'authors'}
            onChange={() => onTabChange('authors')}
          />
          <Users className="icon" size={18} />
          <p className="text">Authors</p>
        </label>
        <label className="label">
          <input
            type="radio"
            id="tab-sections"
            name="document-tab"
            value="sections"
            checked={activeTab === 'sections'}
            onChange={() => onTabChange('sections')}
          />
          <BookOpen className="icon" size={18} />
          <p className="text">Sections</p>
        </label>
        <label className="label">
          <input
            type="radio"
            id="tab-references"
            name="document-tab"
            value="references"
            checked={activeTab === 'references'}
            onChange={() => onTabChange('references')}
          />
          <Link className="icon" size={18} />
          <p className="text">References</p>
        </label>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .radio-input {
    display: flex;
    flex-direction: row;
    gap: 12px;
    align-items: center;
  }

  .radio-input * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
  }

  .radio-input label {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0px 16px;
    width: auto;
    cursor: pointer;
    height: 42px;
    position: relative;
  }

  .radio-input label::before {
    position: absolute;
    content: "";
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 38px;
    z-index: -1;
    transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    border-radius: 8px;
    border: 2px solid transparent;
  }

  .radio-input label:hover::before {
    transition: all 0.2s ease;
    background-color: rgba(37, 99, 235, 0.08);
    border-color: rgba(37, 99, 235, 0.2);
  }

  .radio-input .label:has(input:checked)::before {
    background-color: rgba(37, 99, 235, 0.12);
    border-color: rgba(37, 99, 235, 0.3);
    height: 42px;
  }

  .radio-input .label .text {
    color: #374151;
    font-size: 14px;
    font-weight: 600;
  }

  .radio-input .label .icon {
    color: #6b7280;
    flex-shrink: 0;
  }

  .radio-input .label:has(input:checked) .text {
    color: #2563eb;
  }

  .radio-input .label:has(input:checked) .icon {
    color: #2563eb;
  }

  .radio-input .label input[type="radio"] {
    background-color: #fff;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    border: 2px solid #d1d5db;
  }

  .radio-input .label input[type="radio"]:checked {
    background-color: #2563eb;
    border-color: #2563eb;
    -webkit-animation: pulse 0.7s forwards;
    animation: pulse 0.7s forwards;
  }

  .radio-input .label input[type="radio"]:before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    transition: all 0.1s cubic-bezier(0.165, 0.84, 0.44, 1);
    background-color: #fff;
    transform: scale(0);
  }

  .radio-input .label input[type="radio"]:checked::before {
    transform: scale(1);
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.4);
    }
    70% {
      box-shadow: 0 0 0 8px rgba(37, 99, 235, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(37, 99, 235, 0);
    }
  }
`;

export default DocumentSectionRadio;
