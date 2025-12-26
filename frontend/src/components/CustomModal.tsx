import type { ReactNode } from "react";
import { RxCross2 } from "react-icons/rx";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

const CustomModal = ({ isOpen, onClose, title, children }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal box */}
      <div className="relative bg-white rounded-xl shadow-lg w-full max-w-lg p-6 z-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>

          <button onClick={onClose} className="text-gray-400 cursor-pointer hover:text-gray-600">
            <RxCross2 />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
};

export default CustomModal;
