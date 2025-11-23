import { AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorPopupProps {
  message: string;
  onClose: () => void;
}

const ErrorPopup = ({ message, onClose }: ErrorPopupProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-background border border-red-200 rounded-lg p-6 max-w-md mx-4 shadow-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-red-900 mb-2">Error</h3>
            <p className="text-sm text-red-700">{message}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-6 w-6 p-0 hover:bg-red-100"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm" onClick={onClose}>
            OK
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPopup;