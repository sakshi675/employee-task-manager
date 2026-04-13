import React from 'react';

function FailedTask({ data }) {
  return (
    <div className="flex flex-col justify-between flex-shrink-0 w-[25%] min-h-[300px] p-6 rounded-3xl bg-amber-600 transition-all duration-300">

      {/* Top Content */}
      <div>
        {/* Header */}
        <div className="flex justify-between items-center">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-black/30">
            Failed
          </span>
          <span className="text-xs text-gray-200">{data.date}</span>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold mt-5 leading-snug">
          {data.description}
        </h2>

        {/* Details */}
        <p className="mt-3 text-sm text-gray-200 leading-relaxed">
          {data.details}
        </p>
      </div>

      {/* Bottom Button (aligned with others) */}
      <button className="w-full py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold tracking-wide shadow-md active:scale-95 transition-all duration-200">
         Failed
      </button>

    </div>
  );
}

export default FailedTask;