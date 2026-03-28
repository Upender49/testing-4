import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { TeacherHeader } from "./TeacherHeader";
import { TeacherSidebar } from "./TeacherSideBar";

export function TeacherDashboard() {
    const [state, setState] = useState(() => {
        const width = typeof window !== 'undefined' ? window.innerWidth : 1024;
        return {
            uiState: {
                isSidebarCollapsed: width >= 640 && width < 768,
                isSidebarOpen: false,
                activeMenu: "teacher-dashboard"
            },
            tooltip: {
                visible: false,
                text: "",
                top: 0,
                left: 0,
                position: "right"
            },
            teacherData: {
                "_id": "65f0a002c3d4e5f600000201",
                "first_name": "Robert",
                "last_name": "Fox",
                "title": "Dr.",
                "roll_no": "TCH-2018-042",
                "designation": "Associate Prof",
                "joining_year": "2018"
            }
        };
    });

    function handleResize() {
        const width = window.innerWidth;
        setState(prev => {
            const ui = { ...prev.uiState };
            if (width < 640) {
                if (ui.isSidebarCollapsed || ui.isSidebarOpen) {
                    ui.isSidebarOpen = false;
                    ui.isSidebarCollapsed = false;
                }
            } else if (width < 768) {
                if (!ui.isSidebarCollapsed || ui.isSidebarOpen) {
                    ui.isSidebarCollapsed = true;
                    ui.isSidebarOpen = false;
                }
            } else {
                if (ui.isSidebarCollapsed || ui.isSidebarOpen) {
                    ui.isSidebarCollapsed = false;
                    ui.isSidebarOpen = false;
                }
            }
            return { ...prev, uiState: ui };
        });
    }

    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    function handleMouseEnter(e, text, position = "right") {
        const isHeaderItem = e.currentTarget.closest('header');
        if (!state.uiState.isSidebarCollapsed && !isHeaderItem) return;

        const rect = e.currentTarget.getBoundingClientRect();

        if (position === "bottom") {
            setState(prev => ({
                ...prev,
                tooltip: {
                    visible: true,
                    text,
                    top: rect.bottom + 8,
                    left: rect.left + rect.width / 2,
                    position: "bottom"
                }
            }));
        } else {
            setState(prev => ({
                ...prev,
                tooltip: {
                    visible: true,
                    text,
                    top: rect.top + rect.height / 2,
                    left: rect.right + 6,
                    position: "right"
                }
            }));
        }
    }

    function handleMouseLeave() {
        setState(prev => ({
            ...prev,
            tooltip: { ...prev.tooltip, visible: false }
        }));
    }

    function handleMenuSelection(menuId) {
        setState(prev => ({
            ...prev,
            uiState: {
                ...prev.uiState,
                activeMenu: menuId,
                isSidebarOpen: window.innerWidth < 640 ? false : prev.uiState.isSidebarOpen
            }
        }));
    }

    function handleToggleSidebar() {
        setState(prev => {
            const ui = { ...prev.uiState };
            if (window.innerWidth < 640) {
                ui.isSidebarOpen = !ui.isSidebarOpen;
            } else {
                ui.isSidebarCollapsed = !ui.isSidebarCollapsed;
            }
            return { ...prev, uiState: ui };
        });
    }

    function expandSidebar() {
        setState(prev => {
            if (prev.uiState.isSidebarCollapsed) {
                return {
                    ...prev,
                    uiState: { ...prev.uiState, isSidebarCollapsed: false }
                };
            }
            return prev;
        });
    }

    function handleMobileOverlayClick() {
        setState(prev => ({
            ...prev,
            uiState: { ...prev.uiState, isSidebarOpen: false }
        }));
    }

    return (
        <div className="bg-[#012029] flex flex-col h-dvh overflow-hidden font-body">
            <TeacherHeader
                teacherData={state.teacherData}
                onToggleSidebar={handleToggleSidebar}
                handleMouseEnter={handleMouseEnter}
                handleMouseLeave={handleMouseLeave}
            />

            <div className="flex flex-1 overflow-hidden relative">
                {state.uiState.isSidebarOpen && (
                    <div 
                        className="fixed inset-0 bg-black/50 z-20 sm:hidden" 
                        onClick={handleMobileOverlayClick}
                    ></div>
                )}

                <TeacherSidebar
                    uiState={state.uiState}
                    expandSidebar={expandSidebar}
                    teacherData={state.teacherData}
                    handleMenuSelection={handleMenuSelection}
                    handleMouseEnter={handleMouseEnter}
                    handleMouseLeave={handleMouseLeave}
                />

                <main className="flex-1 flex flex-col min-w-0 transition-all duration-300 relative bg-gray-50">
                    <div className="p-8 flex-1 overflow-y-auto w-full h-full flex flex-col items-center justify-center text-gray-400">
                        <p className="font-bold text-xl text-slate-700">Teacher Dashboard Content</p>
                        <p className="mt-2 text-sm text-slate-500">Currently viewing: <span className="font-semibold text-blue-600">{state.uiState.activeMenu}</span></p>
                    </div>
                </main>
            </div>

            {state.tooltip.visible && createPortal(
                <div
                    style={{
                        top: state.tooltip.top,
                        left: state.tooltip.position === "bottom" ? state.tooltip.left : undefined,
                        marginLeft: state.tooltip.position === "bottom" ? 0 : "6px"
                    }}
                    className={`fixed px-3 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg transition-all duration-200 whitespace-nowrap z-1000 shadow-2xl pointer-events-none border border-white/10 flex items-center ${state.tooltip.position === "bottom" ? "-translate-x-1/2" : "left-20 -translate-y-1/2"}`}
                >
                    {state.tooltip.text}
                    <div className={`absolute border-[6px] border-transparent ${state.tooltip.position === "bottom" ? "bottom-full left-1/2 -translate-x-1/2 border-b-slate-900" : "right-full top-1/2 -translate-y-1/2 border-r-slate-900"}`}></div>
                </div>,
                document.body
            )}
        </div>
    );
}