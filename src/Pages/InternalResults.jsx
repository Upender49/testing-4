import React from 'react';
import { ArrowLeft, Info } from 'lucide-react';

export default function InternalResults() {
    return (
        <div className="bg-gray-50 font-body min-h-screen text-gray-800">
            <header className="bg-[#051F3E] shadow-md h-16 flex items-center px-4 sm:px-8 sticky top-0 z-40">
                <div className="flex items-center gap-4 w-full max-w-5xl">
                    <a href="results.html" className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus:ring-2 focus:ring-white/20">
                        <ArrowLeft className="w-5 h-5" />
                    </a>
                    <h1 className="font-heading font-bold text-lg text-white">Internal Assessment Results</h1>
                </div>
            </header>

            <main className="p-4 sm:p-8 flex justify-center pb-20">
                <div className="w-full max-w-5xl">
                    <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-4">
                        <div>
                            <h2 className="text-2xl font-bold font-heading text-[#051F3E] mb-1">B.Tech III Year - II Sem</h2>
                            <p className="text-sm font-medium text-gray-500">Student: Amanda Olamide (23B81A05Q5)</p>
                        </div>
                        <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-xl inline-flex items-center gap-2 shadow-sm">
                            <Info className="w-4 h-4 text-[#051F3E]" />
                            <span className="text-sm font-semibold text-[#051F3E]">Mid-Term / Internal Marks</span>
                        </div>
                    </div>

                    <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-125">
                                <thead>
                                    <tr className="bg-[#051F3E] border-b border-[#051F3E]">
                                        <th className="px-6 py-4 text-sm font-bold text-white font-heading w-2/3 border-r border-[#ffffff33]">Subject</th>
                                        <th className="px-6 py-4 text-sm font-bold text-white font-heading">Marks</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {/* Theory Subjects */}
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Computer Networking</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">34</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 40</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Algorithms Design and Analysis</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">38</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 40</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Web Technologies</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">35</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 40</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Data Science</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">31</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 40</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Principles of Programming Languages</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">32</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 40</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Basics of Financial Services and Markets</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">36</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 40</span>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Lab Subjects */}
                                    <tr className="hover:bg-blue-50/50 transition-colors bg-blue-50/30">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Algorithms and Data Science Lab</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">19</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 20</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-blue-50/50 transition-colors bg-blue-50/30">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Web Technologies Lab</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">20</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 20</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-blue-50/50 transition-colors bg-blue-50/30">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Case Tools Lab</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">18</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 20</span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-blue-50/50 transition-colors bg-blue-50/30">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r border-gray-100">Mobile Application Development Lab</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-gray-900">19</span>
                                                <span className="text-xs font-semibold text-gray-400">/ 20</span>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-4 flex gap-2 items-center text-sm text-gray-500 justify-end">
                        <div className="w-3 h-3 bg-blue-50 border border-blue-100 rounded-sm"></div>
                        <span>Lab Subjects</span>
                    </div>
                </div>
            </main>
        </div>
    );
}