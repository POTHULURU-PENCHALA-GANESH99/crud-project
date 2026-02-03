import React from 'react';
import { ExpandIcon, Users } from 'lucide-react';

export default function StatsCard({title,value,icon,bgIcon="bg-gray-700",iconColor="text-white",gradient="from-gray-900 to-gray-800",description=""}) {
	return (
		<div 
		className={`rounded-lg shadow-lg p-6 border bg-linear-to-r ${gradient} border-gray-800 transform hover:scale-105
				          transition-all bg-red-300 `}>

		<div className="flex justify-between items-start">
			<div>
				<p className="text-gray-300 text-sm font-medium">{title}</p>
				<p className="text-3xl font-bold mt-2" style={{color:value.color || "white"}}>{value.number}</p>
				{description && (
				<p className="text-gray-400 text-sm mt-1">{description}</p>
				)}
			</div>
			<div className={`p-3 rounded-lg flex items-center justify-center ${bgIcon}`}>
				<Users/>
			</div>
		</div>				
				
		</div>
	);
}



