import { c as createLucideIcon, r as reactExports } from "./index-Du2f8b4d.js";
import { E as ExternalBlob } from "./use-backend-BQCpm5y3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
const initialState = {
  isUploading: false,
  progress: 0,
  error: null
};
function useFileUpload() {
  const [state, setState] = reactExports.useState(initialState);
  const reset = reactExports.useCallback(() => {
    setState(initialState);
  }, []);
  const uploadFile = reactExports.useCallback(
    async (file) => {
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
    []
  );
  return { uploadFile, state, reset };
}
export {
  Upload as U,
  useFileUpload as u
};
