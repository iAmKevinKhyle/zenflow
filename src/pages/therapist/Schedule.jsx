import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  MoreVertical,
  Calendar as CalendarIcon,
  Filter,
  RefreshCw,
  ImageIcon,
} from "lucide-react";
import { getSchedule, removeBlock } from "../../services/therapistServices";
import toast from "react-hot-toast";
import BlockTimeModal from "./BlockTimeModal";
import ConfirmModal from "../../components/ConfirmModal";
import AuthenticatedImage from "../../components/AuthenticatedImage";

const Schedule = () => {
  const [scheduleData, setScheduleData] = useState([]);
  const [prefilledStart, setPrefilledStart] = useState("");
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [showUnblockConfirmModal, setShowUnblockConfirmModal] = useState(false);
  const [unBlockLoading, setUnblockLoading] = useState(false);
  const [hasRefresh, setHasRefresh] = useState(false);
  const [selectedBlockId, setSelectedBlockId] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );

  const hours = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
  ];

  useEffect(() => {
    loadSchedule();
    // todo: fix time zone conflict
  }, [selectedDate, hasRefresh]);

  const loadSchedule = async () => {
    try {
      const res = await getSchedule(selectedDate, selectedDate);
      if (res.success) {
        setScheduleData(res.data);
        toast.success("Schedule reloaded.");
      }
    } catch (error) {
      toast.error(error.message || "Failed to load schedule");
    }
  };

  const generateDays = () => {
    const days = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        fullDate: date.toISOString().split("T")[0],
        displayDay: date.toLocaleDateString("en-US", { weekday: "short" }),
        displayDate: date.getDate(),
      });
    }
    return days;
  };

  const getBlockForHour = (hour) => {
    return scheduleData.find((block) => block.startTime === hour);
  };

  const handleBlockTime = (hour) => {
    setPrefilledStart(hour);
    setIsBlockModalOpen(true);
  };

  const handleUnblock = (blockId) => {
    setShowUnblockConfirmModal(true);
    setSelectedBlockId(blockId);
  };

  const processUnblock = async () => {
    setUnblockLoading(true);
    try {
      await removeBlock(selectedBlockId);
      toast.success("Time unblocked");
      loadSchedule();
    } catch (err) {
      toast.error("Failed to unblock");
    } finally {
      setUnblockLoading(false);
      setSelectedBlockId("");
      setShowUnblockConfirmModal(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header & Month Picker */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-teal-600 font-black uppercase text-xs tracking-widest mb-1">
              <CalendarIcon size={14} />
              April 2026
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              My Schedule
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setHasRefresh(!hasRefresh)}
              title="Refresh"
              className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-600 hover:bg-gray-100 transition"
            >
              <RefreshCw size={20} />
            </button>
            <button
              onClick={() => {
                setPrefilledStart("09:00");
                setIsBlockModalOpen(true);
              }}
              className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2"
            >
              <Plus size={18} /> Block Time
            </button>
          </div>
        </div>

        {/* Horizontal Calendar Strip */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8 overflow-x-auto no-scrollbar">
          <div className="flex justify-between items-center min-w-[600px]">
            {generateDays().map((d, i) => (
              <button
                key={i}
                onClick={() => setSelectedDate(d.fullDate)}
                className={`flex flex-col items-center justify-center w-14 py-4 rounded-2xl transition-all ${
                  selectedDate === d.fullDate
                    ? "bg-teal-600 text-white shadow-lg shadow-teal-100 scale-110"
                    : "bg-transparent text-gray-400 hover:bg-gray-50"
                }`}
              >
                <span className="text-[10px] font-bold uppercase mb-1">
                  {d.displayDay}
                </span>
                <span className="text-lg font-black">{d.displayDate}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Timeline View */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 px-2 flex items-center gap-2">
            Timeline <div className="h-px flex-1 bg-gray-200"></div>
          </h2>

          <div className="space-y-3">
            {hours.map((hour, i) => {
              const block = getBlockForHour(hour);
              const isBooking = block?.type === "booking";
              const isPersonal = block?.type === "personal_block";

              return (
                <div key={i} className="flex gap-4 items-start">
                  <span className="w-20 pt-4 text-right text-xs font-black text-gray-400 uppercase">
                    {hour}
                  </span>

                  {isBooking ? (
                    <div className="flex-1 bg-white border-l-4 border-teal-500 rounded-2xl p-5 shadow-sm flex justify-between items-center">
                      <div>
                        <p className="text-[10px] font-black text-teal-600 uppercase mb-1">
                          {block.bookingId?.service?.name}
                        </p>
                        <h4 className="font-bold text-gray-900">
                          {block.bookingId?.customerId?.firstName}{" "}
                          {block.bookingId?.customerId?.lastName}
                        </h4>
                      </div>
                      <div
                        className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden border-2 border-white shadow-sm"
                      >
                        {block.bookingId?.customerId?.profileUrl ? (
                          <AuthenticatedImage
                            path={`/files/profile/${block.bookingId?.customerId?.profileUrl.split("/").pop()}`}
                            className="max-w-full max-h-[600px] object-contain"
                            alt="Payment Proof"
                          />
                        ) : (
                          <div className="flex justify-center items-center w-full h-full">
                            <ImageIcon size={24} />
                          </div>
                        )}
                      </div>
                    </div>
                  ) : isPersonal ? (
                    <div className="flex-1 bg-gray-100 border-l-4 border-gray-400 rounded-2xl p-5 flex justify-between items-center">
                      <span className="text-sm font-bold text-gray-500 italic">
                        Personal Time
                      </span>
                      <button
                        onClick={() => handleUnblock(block._id)}
                        className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline"
                      >
                        Unblock
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleBlockTime(hour)}
                      className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl p-5 text-left group hover:border-teal-300 hover:bg-teal-50/30 transition-all"
                    >
                      <span className="text-sm font-bold text-gray-300 group-hover:text-teal-600 flex items-center gap-2">
                        <Plus size={16} /> Mark as unavailable
                      </span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <BlockTimeModal
        isOpen={isBlockModalOpen}
        onClose={() => setIsBlockModalOpen(false)}
        selectedDate={selectedDate}
        prefilledStart={prefilledStart}
        onBlockSuccess={loadSchedule}
      />

      {showUnblockConfirmModal && (
        <ConfirmModal
          title="Unblock Time"
          message="Are you sure you want make this time available?"
          confirmText="Unblock"
          cancelText="Cancel"
          loading={unBlockLoading}
          onCancel={() => setShowUnblockConfirmModal(false)}
          onConfirm={processUnblock}
        />
      )}
    </div>
  );
};

export default Schedule;
