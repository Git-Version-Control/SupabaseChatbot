import { useRef } from 'react';
import { useDocument } from '../hooks/useDocument';

interface AddDocumentProps {
  onDocumentUploaded?: () => void;
}

const AddDocument = ({ onDocumentUploaded }: AddDocumentProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isUploading, uploadMessage, uploadDocument, clearUploadMessage } = useDocument();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    await uploadDocument(file);
    
    // Clear file input
    if (fileInputRef.current) fileInputRef.current.value = '';
    
    // Call callback if provided
    onDocumentUploaded?.();
  };

  const handleAddDocumentClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      {/* Add Document Button */}
      <div style={{ marginBottom: "32px" }}>
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFileSelect}
          disabled={isUploading}
        />
        <button
          onClick={handleAddDocumentClick}
          disabled={isUploading}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 20px",
            borderRadius: "10px",
            background: isUploading ? "#a0c4ff" : "linear-gradient(90deg,#0066cc,#2a9df4)",
            color: "white",
            border: "none",
            cursor: isUploading ? "not-allowed" : "pointer",
            fontWeight: 600,
            fontSize: "15px",
            boxShadow: "0 4px 12px rgba(0,102,204,0.2)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            if (!isUploading) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,102,204,0.3)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,102,204,0.2)";
          }}
        >
          <span style={{ fontSize: "18px" }}>{isUploading ? "⏳" : "+"}</span>
          {isUploading ? "Uploading..." : "Add Document"}
        </button>
      </div>

      {/* Upload Message */}
      {uploadMessage && (
        <div
          style={{
            marginBottom: "24px",
            padding: "12px 16px",
            borderRadius: "8px",
            background: uploadMessage.type === 'success' ? "#d1fae5" : "#fee2e2",
            color: uploadMessage.type === 'success' ? "#065f46" : "#991b1b",
            border: `1px solid ${uploadMessage.type === 'success' ? "#a7f3d0" : "#fecaca"}`,
            fontWeight: 500,
            fontSize: "14px",
          }}
        >
          {uploadMessage.type === 'success' ? "✓ " : "✗ "}
          {uploadMessage.text}
        </div>
      )}
    </div>
  );
}

export default AddDocument;
