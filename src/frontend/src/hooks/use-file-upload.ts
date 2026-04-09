import { ExternalBlob } from "@/backend";
import { useCallback, useState } from "react";

export interface UploadState {
  isUploading: boolean;
  progress: number;
  error: string | null;
}

export interface UseFileUploadReturn {
  uploadFile: (file: File) => Promise<ExternalBlob | null>;
  state: UploadState;
  reset: () => void;
}

const initialState: UploadState = {
  isUploading: false,
  progress: 0,
  error: null,
};

export function useFileUpload(): UseFileUploadReturn {
  const [state, setState] = useState<UploadState>(initialState);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const uploadFile = useCallback(
    async (file: File): Promise<ExternalBlob | null> => {
      setState({ isUploading: true, progress: 0, error: null });

      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
          setState((prev) => ({ ...prev, progress: pct }));
        });

        setState({ isUploading: false, progress: 100, error: null });
        return blob;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Upload failed";
        setState({ isUploading: false, progress: 0, error: message });
        return null;
      }
    },
    [],
  );

  return { uploadFile, state, reset };
}
