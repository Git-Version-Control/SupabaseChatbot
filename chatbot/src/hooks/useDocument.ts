import { useState, useCallback } from 'react';
import supabase from '../lib/supabase';

export interface Document {
  id: string;
  file_name: string;
  status: string;
  created_at: string;
}

export interface UploadMessage {
  type: 'success' | 'error';
  text: string;
}

interface UseDocumentReturn {
  documents: Document[];
  isLoading: boolean;
  isUploading: boolean;
  uploadMessage: UploadMessage | null;
  fetchDocuments: () => Promise<void>;
  uploadDocument: (file: File) => Promise<void>;
  clearUploadMessage: () => void;
}

export const useDocument = (): UseDocumentReturn => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<UploadMessage | null>(null);

  const fetchDocuments = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setDocuments([]);
        return;
      }

      // Fetch documents from your documents table
      const { data, error } = await supabase
        .from('documents')
        .select('id, file_name, status, created_at')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching documents:', error);
        setDocuments([]);
      } else {
        setDocuments(data || []);
      }
    } catch (err) {
      console.error('Error:', err);
      setDocuments([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const uploadDocument = useCallback(async (file: File) => {
    setIsUploading(true);
    setUploadMessage(null);

    try {
      // Get current session
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setUploadMessage({ type: 'error', text: 'You must be logged in to upload documents' });
        setIsUploading(false); 
        return;
      }

      // Create FormData for multipart/form-data upload
      const formData = new FormData();
      formData.append('file', file);
      formData.append('fileName', file.name);
      formData.append('contentType', file.type);

      // Call Supabase Edge Function with FormData
      console.log(session.access_token);
      const { data, error } = await supabase.functions.invoke('document-upload', {
        body: formData,
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (error) {
        setUploadMessage({ type: 'error', text: `Upload failed: ${error.message}` });
      } else {
        setUploadMessage({ type: 'success', text: `Document "${file.name}" uploaded successfully!` });
        // Refresh document list
        await fetchDocuments();
      }
    } catch (err) {
      setUploadMessage({ type: 'error', text: `Error: ${err instanceof Error ? err.message : 'Unknown error'}` });
    } finally {
      setIsUploading(false);
    }
  }, [fetchDocuments]);

  const clearUploadMessage = useCallback(() => {
    setUploadMessage(null);
  }, []);

  return {
    documents,
    isLoading,
    isUploading,
    uploadMessage,
    fetchDocuments,
    uploadDocument,
    clearUploadMessage,
  };
};
