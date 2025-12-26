import toast from "react-hot-toast";

export const showLoadingToast = (message: string) => {
  return toast.loading(message);
};

export const showSuccessToast = (message: string, toastId?: string) => {
  if (toastId) {
    toast.success(message, { id: toastId });
  } else {
    toast.success(message);
  }
};

export const showErrorToast = (message: string, toastId?: string) => {
  if (toastId) {
    toast.error(message, { id: toastId });
  } else {
    toast.error(message);
  }
};
