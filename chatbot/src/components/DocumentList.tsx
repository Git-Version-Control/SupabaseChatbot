import { useEffect } from 'react';
import { useDocument } from '../hooks/useDocument';

const DocumentList = () => {
  const { documents, isLoading, fetchDocuments } = useDocument();

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  return (
    <div>
      {/* Document List */}
      <div style={{ marginTop: "32px" }}>
        <h2 style={{ marginBottom: "16px", fontSize: "18px", fontWeight: 600 }}>Documents</h2>
        
        {isLoading ? (
          <div style={{ textAlign: "center", padding: "24px", color: "#666" }}>
            Loading documents...
          </div>
        ) : documents.length === 0 ? (
          <div style={{ textAlign: "center", padding: "24px", color: "#999" }}>
            No documents uploaded yet
          </div>
        ) : (
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e0e0e0", backgroundColor: "#f5f5f5" }}>
                <th style={{ padding: "12px", textAlign: "left", fontWeight: 600 }}>Name</th>
                <th style={{ padding: "12px", textAlign: "left", fontWeight: 600 }}>Status</th>
                <th style={{ padding: "12px", textAlign: "left", fontWeight: 600 }}>Created At</th>
                <th style={{ padding: "12px", textAlign: "center", fontWeight: 600 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id} style={{ borderBottom: "1px solid #e0e0e0" }}>
                  <td style={{ padding: "12px" }}>{doc.file_name}</td>
                  <td style={{ padding: "12px" }}>
                    <span style={{
                      display: "inline-block",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 500,
                      backgroundColor: doc.status === 'completed' ? "#d1fae5" : "#fef3c7",
                      color: doc.status === 'completed' ? "#065f46" : "#92400e",
                    }}>
                      {doc.status}
                    </span>
                  </td>
                  <td style={{ padding: "12px" }}>
                    {new Date(doc.created_at).toLocaleDateString()} {new Date(doc.created_at).toLocaleTimeString()}
                  </td>
                  <td style={{ padding: "12px", textAlign: "center" }}>
                    <button
                      onClick={() => {
                        // TODO: Handle chat action
                        console.log('Chat with document:', doc.id);
                      }}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        backgroundColor: "#0066cc",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: 500,
                      }}
                    >
                      Chat
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default DocumentList;
