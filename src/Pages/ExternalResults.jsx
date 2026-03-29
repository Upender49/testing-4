import React from 'react';
import { ArrowLeft, Award } from 'lucide-react';

export function ExternalResults() {
    return (
        <div className="bg-gray-50 font-body min-h-screen text-gray-800">
            <header className="bg-[#051F3E] shadow-md h-16 flex items-center px-4 sm:px-8 sticky top-0 z-40">
                <div className="flex items-center gap-4 w-full max-w-5xl">
                    <a href="results.html" className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus:ring-2 focus:ring-white/20">
                        <ArrowLeft className="w-5 h-5" />
                    </a>
                    <h1 className="font-heading font-bold text-lg text-white">External Semester Results</h1>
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
                            <Award className="w-4 h-4 text-[#051F3E]" />
                            <span className="text-sm font-semibold text-[#051F3E]">Final University Results</span>
                        </div>
                    </div>

                    <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-150">
                                <thead>
                                    <tr className="bg-[#051F3E] border-b border-[#051F3E]">
                                        <th className="px-6 py-4 font-bold text-white font-heading border-r border-[#ffffff33] w-[60%]">Subject</th>
                                        <th className="px-6 py-4 font-bold text-white font-heading border-r border-[#ffffff33] w-[20%]">Grade</th>
                                        <th className="px-6 py-4 font-bold text-white font-heading w-[20%]">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Computer Networking</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">A+</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Algorithms Design and Analysis</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">S</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Web Technologies</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">A+</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Data Science</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">A</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Principles of Programming Languages</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">A</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Basics of Financial Services and Markets</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">A</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Algorithms and Data Science Lab</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">A+</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Web Technologies Lab</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">S</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Case Tools Lab</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">A+</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-3.5 border-r border-gray-100 whitespace-nowrap">Mobile Application Development Lab</td>
                                        <td className="px-6 py-3.5 border-r border-gray-100 font-medium">A+</td>
                                        <td className="px-6 py-3.5 font-medium">PASS</td>
                                    </tr>
                                    <tr className="bg-[#fcfdff] h-8">
                                        <td colSpan="3"></td>
                                    </tr>
                                    <tr className="bg-white hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-700 border-r border-gray-100 whitespace-nowrap">SGPA</td>
                                        <td colSpan="2" className="px-6 py-4 font-medium text-gray-800">8.8</td>
                                    </tr>
                                    <tr className="bg-white hover:bg-gray-50/50 transition-colors border-b border-gray-100">
                                        <td className="px-6 py-4 font-medium text-gray-700 border-r border-gray-100 whitespace-nowrap">CGPA</td>
                                        <td colSpan="2" className="px-6 py-4 font-medium text-gray-800">8.82</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}