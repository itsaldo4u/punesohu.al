import {
  Settings as SettingsIcon,
  Globe,
  Activity,
  AlertCircle,
} from "lucide-react";

export const SettingsTab: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* System Settings */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <SettingsIcon className="h-5 w-5 mr-2 text-blue-600" />
          Cilësimet e Sistemit
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Auto-approval për ofertat e punës</p>
              <p className="text-sm text-gray-500">
                Ofertat aprovohen automatikisht pa rishikim
              </p>
            </div>
            <input type="checkbox" className="w-5 h-5 accent-blue-600" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Njoftimet Email për Admin</p>
              <p className="text-sm text-gray-500">
                Merr email për çdo veprim të rëndësishëm
              </p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-5 h-5 accent-blue-600"
            />
          </div>
        </div>
        <button className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition">
          Ruaj Cilësimet
        </button>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 border-2 border-red-200 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-red-700 mb-4 flex items-center">
          <AlertCircle className="h-5 w-5 mr-2" />
          Zona e Rrezikshme
        </h3>
        <div className="space-y-3">
          <button className="w-full py-2 bg-white border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition font-medium">
            Eksporto të gjitha të dhënat
          </button>
          <button className="w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium">
            Reset Database (Kujdes!)
          </button>
        </div>
      </div>
    </div>
  );
};
