export default function StatCard({ title, value, icon, bgColor }) {
  return (
    <div className={`${bgColor} p-6 rounded-3xl shadow-sm text-white flex items-center justify-between`}>
      <div>
        <p className="text-sm opacity-90 font-medium">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className="bg-white/20 p-3 rounded-2xl">
        {icon}
      </div>
    </div>
  );
}