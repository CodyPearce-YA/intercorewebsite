'use client'
import React from "react";
import { FiDownload, FiCheck } from 'react-icons/fi';

interface DownloadButtonProps {
  filePath: string;
  children: React.ReactNode;
  className?: string;
  downloadName?: string;
  disabled?: boolean;
  isLoading?: boolean;
  variant?: 'primary' | 'secondary';
}

export default function DownloadButton({
  filePath,
  children,
  className = "",
  downloadName,
  disabled = false,
  isLoading = false,
  variant = 'primary'
}: DownloadButtonProps) {
  const handleDownload = async () => {
    try {
      // Create a temporary anchor element
      const link = document.createElement("a");
      link.href = filePath;
     
      // Set the download attribute with the desired filename
      if (downloadName) {
        link.download = downloadName;
      }
     
      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed:", error);
      // You could add a toast notification here
    }
  };

  const baseClasses = "inline-flex items-center justify-center px-6 py-3 border text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
 
  const variantClasses = {
    primary: "bg-black text-white border-black hover:bg-gray-800 focus:ring-black",
    secondary: "bg-transparent text-black border-black hover:bg-black hover:text-white focus:ring-black"
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <button
      onClick={handleDownload}
      disabled={disabled || isLoading}
      className={buttonClasses}
      aria-label={`Download ${downloadName || "file"}`}
    >
      {isLoading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          Downloading...
        </>
      ) : (
        <>
          <FiDownload className="mr-2" size={16} />
          {children}
        </>
      )}
    </button>
  );
}