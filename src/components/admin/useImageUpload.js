"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ *
 *  Shared image uploader for the dashboard.
 *
 *  Files go straight from the browser to Cloudinary (signed by
 *  /api/cloudinary-signature, admin only), so there is no server body
 *  limit. Only the resulting URL is posted to a server action.
 * ------------------------------------------------------------------ */

export const MAX_MB = 10; // Cloudinary free plan limit per image
export const MAX_BYTES = MAX_MB * 1024 * 1024;
export const ACCEPT = "image/jpeg,image/png,image/webp,image/avif,image/gif";

export const EMPTY_SLOT = {
  url: "",
  preview: "",
  status: "idle", // idle | uploading | done
  progress: 0,
  name: "",
  size: 0,
  error: "",
};

export const formatSize = (bytes) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/* browser -> Cloudinary, with real upload progress */
export async function uploadToCloudinary(file, onProgress, folder) {
  const signatureResponse = await fetch("/api/cloudinary-signature", {
    method: "POST",
    ...(folder
      ? {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ folder }),
        }
      : {}),
  });
  const signature = await signatureResponse.json().catch(() => ({}));

  if (!signatureResponse.ok) {
    throw new Error(signature.error || "Please sign in again.");
  }

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", signature.apiKey);
  body.append("timestamp", signature.timestamp);
  body.append("folder", signature.folder);
  body.append("signature", signature.signature);

  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();

    request.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`
    );

    request.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    request.onload = () => {
      let data = {};

      try {
        data = JSON.parse(request.responseText);
      } catch {
        data = {};
      }

      if (request.status >= 200 && request.status < 300 && data.secure_url) {
        resolve(data.secure_url);
      } else {
        reject(new Error(data.error?.message || "Image upload failed."));
      }
    };

    request.onerror = () =>
      reject(new Error("Network error. Check your connection and try again."));

    request.send(body);
  });
}

/* one image field: current url, local preview, progress, errors */
export function useImageSlot(initialUrl, folder) {
  const initial = initialUrl
    ? { ...EMPTY_SLOT, url: initialUrl, status: "done" }
    : EMPTY_SLOT;

  const [state, setState] = useState(initial);
  const token = useRef(0);
  const settled = useRef(initial);

  // Free the temporary preview URL when it is replaced or the form closes.
  const { preview } = state;
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const pick = useCallback(
    async (file) => {
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        setState((s) => ({
          ...s,
          error: "Please choose an image file (JPG, PNG or WEBP).",
        }));
        return;
      }

      if (file.size > MAX_BYTES) {
        setState((s) => ({
          ...s,
          error: `That file is ${formatSize(file.size)}. The limit is ${MAX_MB} MB.`,
        }));
        return;
      }

      const mine = ++token.current;

      setState({
        ...EMPTY_SLOT,
        preview: URL.createObjectURL(file),
        status: "uploading",
        name: file.name,
        size: file.size,
      });

      try {
        const url = await uploadToCloudinary(
          file,
          (progress) => {
            if (token.current === mine) {
              setState((s) => ({ ...s, progress }));
            }
          },
          folder
        );

        if (token.current !== mine) return;

        settled.current = {
          ...EMPTY_SLOT,
          url,
          status: "done",
          name: file.name,
          size: file.size,
        };
        setState((s) => ({ ...s, url, status: "done", progress: 100 }));
      } catch (error) {
        if (token.current !== mine) return;

        // Go back to whatever was there before, and say what went wrong.
        setState({
          ...settled.current,
          error: error.message || "Upload failed. Please try again.",
        });
      }
    },
    [folder]
  );

  const clear = useCallback(() => {
    token.current += 1;
    settled.current = EMPTY_SLOT;
    setState(EMPTY_SLOT);
  }, []);

  return { state, pick, clear };
}
