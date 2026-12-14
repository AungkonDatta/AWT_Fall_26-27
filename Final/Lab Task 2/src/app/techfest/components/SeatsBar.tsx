export default function SeatsBar({booked,seats}:{booked: number; seats: number}){
  const left = seats - booked;
  const percent = Math.round((booked / seats) * 100);
  const full = left <= 0;
  const almostFull = !full && percent >= 90;

  const fillColor = full ? "bg-red-500" : almostFull ? "bg-amber-500" : "bg-emerald-500";

  return (
    <div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
        {/* inline style only here: width is calculated from data */}
        <div className={`h-full rounded-full ${fillColor}`} style={{width: `${percent}%`}}/>
      </div>
      <div className="mt-2 flex items-center justify-between text-xs sm:text-sm">
        <span className="text-gray-500">{booked} / {seats} booked</span>
        {full ? (
          <span className="font-bold text-red-600">No seats left</span>
        ) : almostFull ? (
          <span className="font-bold text-amber-600">Only {left} left!</span>
        ) : (
          <span className="font-semibold text-emerald-600">{left} seats left</span>
        )}
      </div>
    </div>
  );
}