export const StatCard = ({ label, value, color }: any) => (
  <div className="bg-white rounded-xl p-4 shadow-sm ">
    <p className="text-sm text-gray-500">{label}</p>
    <p className={`text-2xl font-bold text-${color}-600`}>{value}</p>
  </div>
);
