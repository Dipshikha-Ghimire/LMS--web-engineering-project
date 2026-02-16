export default function StatCard({ title, value, icon: Icon, colorClass = 'bg-gray-800' }) {
  return (
    <div className={`${colorClass} p-6 rounded-3xl shadow-sm text-white flex items-center justify-between`}>
      <div>
        <p className="text-sm opacity-90 font-medium">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className="bg-white/20 p-3 rounded-2xl flex items-center justify-center">
        {Icon ? <Icon size={28} /> : null}
      </div>
    </div>
  );
}