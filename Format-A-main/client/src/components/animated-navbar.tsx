import React from 'react';
import { ArrowLeft, Plus, Trash2, History, Shield, FilePlus } from "lucide-react";

interface AnimatedNavbarProps {
  onBack: () => void;
  onNew: () => void;
  onDelete: () => void;
  onHistory: () => void;
  showAdmin?: boolean;
  onAdmin?: () => void;
  onNewTabClick?: () => void;
}

const AnimatedNavbar: React.FC<AnimatedNavbarProps> = ({
  onBack,
  onNew,
  onDelete,
  onHistory,
  showAdmin = false,
  onAdmin,
  onNewTabClick
}) => {
  const buttons = [
    { label: 'Back', onClick: onBack, icon: <ArrowLeft size={20} /> },
    { label: 'New', onClick: onNew, icon: <Plus size={20} /> },
    { label: 'Delete', onClick: onDelete, icon: <Trash2 size={20} /> },
    { label: 'History', onClick: onHistory, icon: <History size={20} /> },
  ];

  if (onNewTabClick) {
    buttons.push({ label: 'New Tab', onClick: onNewTabClick, icon: <FilePlus size={20} /> });
  }

  if (showAdmin && onAdmin) {
    buttons.push({ label: 'Admin', onClick: onAdmin, icon: <Shield size={20} /> });
  }

  return (
    <div className="flex justify-center w-full">
      <div className="border border-gray-200/80 py-2 px-2 flex gap-1 shadow-lg rounded-xl bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
        {buttons.map((button, index) => (
          <div key={index} className="group relative px-2 cursor-pointer" onClick={button.onClick}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-purple-50 hover:text-purple-600 transition-colors duration-300">
              <div className="group-hover:scale-110 transition-transform duration-300">
                {button.icon}
              </div>
            </div>
            <span className="absolute -top-12 left-[50%] -translate-x-[50%] z-20 origin-bottom scale-0 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium shadow-lg transition-all duration-300 ease-in-out group-hover:scale-100 before:absolute before:bottom-[-5px] before:left-[50%] before:-translate-x-[50%] before:border-[6px] before:border-transparent before:border-t-white">
              {button.label}
            </span>
          </div>
        ))}
        <div className="group relative px-2">
          <div className="flex h-8 items-center justify-center rounded-lg px-1">
            <img 
              src="/Format A.png" 
              alt="Format A Logo" 
              className="h-6 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedNavbar;
