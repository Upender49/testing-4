import { Calendar, Clock, AlertCircle, Clock3, CheckCircle } from "lucide-react";

export function Card({ assignment }) {
  let bgColor = "";
  let textColor = "";
  let borderColor = "";
  let iconColor = "";

  if (assignment.status === "expired") {
    bgColor = "bg-[#FEE2E2]";
    textColor = "text-red-700";
    borderColor = "border-red-200";
    iconColor = "text-red-600";
  } else if (assignment.status === "pending") {
    bgColor = "bg-[#FFEDD5]";
    textColor = "text-orange-900";
    borderColor = "border-orange-200";
    iconColor = "text-orange-600";
  } else if (assignment.status === "completed") {
    bgColor = "bg-[#DCFCE7]";
    textColor = "text-green-700";
    borderColor = "border-green-200";
    iconColor = "text-green-600";
  }

  function formatDate(isoString) {
    const date = new Date(isoString);
    return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getFullYear()}`;
  }

  return (
    <div className={`${bgColor} relative rounded-2xl rounded-tr-none p-5 md:p-6 border ${borderColor} shadow-sm transition-transform hover:scale-[1.01]`}>
      <div className={`absolute -top-7 right-0 flex items-center gap-1.5 bg-white px-4 py-1.5 rounded-t-xl border ${borderColor} border-b-0 shadow-sm z-10`}>
        {assignment.status === "expired" && <AlertCircle className={`w-3.5 h-3.5 ${iconColor}`} />}
        {assignment.status === "pending" && <Clock3 className={`w-3.5 h-3.5 ${iconColor}`} />}
        {assignment.status === "completed" && <CheckCircle className={`w-3.5 h-3.5 ${iconColor}`} />}
        <span className={`text-[10px] font-bold ${textColor} uppercase`}>
          {assignment.status}
        </span>
      </div>

      <div className="mb-1">
        <p className="text-xs md:text-sm font-medium text-slate-600">
          {assignment.subject.name} ({assignment.subject.category} | {assignment.subject.type})
        </p>
      </div>

      <h3 className={`text-lg md:text-xl font-bold text-slate-800 mb-1 ${assignment.status === "expired" ? "line-through" : ""}`}>
        {assignment.title}
      </h3>

      <div className="flex items-center gap-2 mb-4">
        <span className="text-[10px] font-semibold text-slate-400 uppercase">
          Assigned by:
        </span>
        <div className="flex items-center gap-1.5">
          <img
            src={assignment.assigned_by.profile_image}
            className="w-5 h-5 rounded-full ring-1 ring-white shadow-sm"
            alt="Teacher"
          />
          <span className="text-xs font-semibold text-slate-700">
            {assignment.assigned_by.name}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-slate-600">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-medium">
            {formatDate(assignment.schedule.start_date)} to {formatDate(assignment.schedule.end_date)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <Clock className="w-4 h-4" />
          <span className="text-sm font-medium">
            {assignment.schedule.start_time} to {assignment.schedule.end_time}
          </span>
        </div>
      </div>
    </div>
  );
}