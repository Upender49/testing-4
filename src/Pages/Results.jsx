import React, { useState } from 'react';
import { Calendar, BookOpen, FileText, ChevronDown, ArrowRight } from 'lucide-react';

export function Results() {
    const [formData, setFormData] = useState({
        year: '',
        semester: '',
        examType: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        const { year, semester, examType } = formData;
        
        if (!year || !semester || !examType) {
            alert("Please select Year, Semester, and Exam Type to proceed.");
            return;
        }

        if (examType === 'internal') {
            window.location.href = 'results_internal.html';
        } else {
            window.location.href = 'results_external.html';
        }
    };

    return (
        <div className="bg-gray-50 font-body min-h-dvh flex flex-col text-gray-800">
            <header className="bg-[#051F3E] shadow-sm h-16 flex items-center px-4 sm:px-8 sticky top-0 z-40 shrink-0">
                <div className="flex items-center gap-4 w-full max-w-5xl">
                    <h1 className="font-heading font-bold text-lg text-white tracking-wide">Results</h1>
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-full max-w-105 p-8 sm:p-10 border border-gray-100">
                    
                    <div className="text-center mb-8">
                        <h2 className="font-heading text-[22px] font-bold text-[#0f172a] mb-2 tracking-tight">View Your Results</h2>
                        <p className="text-[13px] text-gray-500 font-medium">Select academic details to view your performance.</p>
                    </div>

                    <form className="space-y-5">
                        <div className="space-y-2">
                            <label className="block text-[13px] font-bold text-gray-800" htmlFor="year">Year</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Calendar className="w-4 h-4 text-gray-400 group-focus-within:text-[#051F3E] transition-colors" />
                                </div>
                                <select 
                                    id="year" 
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    className="w-full h-12 pl-10.5 pr-10 text-[14px] font-semibold bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-[#051F3E]/10 focus:border-[#051F3E] transition-all appearance-none outline-none text-gray-700 cursor-pointer hover:border-gray-300 shadow-sm" 
                                    required
                                >
                                    <option value="" disabled>Select Year</option>
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                    <option value="4">4</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                    <ChevronDown className="w-4 h-4 text-gray-400 group-focus-within:text-[#051F3E]" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[13px] font-bold text-gray-800" htmlFor="semester">Semester</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <BookOpen className="w-4 h-4 text-gray-400 group-focus-within:text-[#051F3E] transition-colors" />
                                </div>
                                <select 
                                    id="semester" 
                                    name="semester"
                                    value={formData.semester}
                                    onChange={handleChange}
                                    className="w-full h-12 pl-10.5 pr-10 text-[14px] font-semibold bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-[#051F3E]/10 focus:border-[#051F3E] transition-all appearance-none outline-none text-gray-700 cursor-pointer hover:border-gray-300 shadow-sm" 
                                    required
                                >
                                    <option value="" disabled>Select Semester</option>
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                    <ChevronDown className="w-4 h-4 text-gray-400 group-focus-within:text-[#051F3E]" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[13px] font-bold text-gray-800" htmlFor="examType">Exam Type</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FileText className="w-4 h-4 text-gray-400 group-focus-within:text-[#051F3E] transition-colors" />
                                </div>
                                <select 
                                    id="examType" 
                                    name="examType"
                                    value={formData.examType}
                                    onChange={handleChange}
                                    className="w-full h-12 pl-10.5 pr-10 text-[14px] font-semibold bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-[#051F3E]/10 focus:border-[#051F3E] transition-all appearance-none outline-none text-gray-700 cursor-pointer hover:border-gray-300 shadow-sm" 
                                    required
                                >
                                    <option value="" disabled>Select Exam Type</option>
                                    <option value="internal">Internal</option>
                                    <option value="external">External</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                    <ChevronDown className="w-4 h-4 text-gray-400 group-focus-within:text-[#051F3E]" />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button 
                                type="button" 
                                onClick={handleSubmit} 
                                className="w-full h-12 bg-[#051F3E] hover:bg-[#031124] text-white rounded-[10px] font-bold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_4px_14px_0_rgba(5,31,62,0.39)] hover:shadow-[0_6px_20px_rgba(5,31,62,0.23)] hover:-translate-y-0.5"
                            >
                                <span className="text-[14px]">View Results</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}