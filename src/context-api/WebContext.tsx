"use client";
import { createContext, useContext, useState } from "react";

interface WebContextProps {
  current: number;
  roomCurrent?: number;
  total: number;
  roomTotal?: number;
  isOpenPillarPopup: boolean;
  isOpenPopUpForm: boolean;
  pillarPopupData: { title: string; description: string };
  setIsOpenPopUpForm: (value: boolean) => void;
  setPillarPopupData: (value: { title: string; description: string }) => void;
  setIsOpenPillarPopup: (value: boolean) => void;
  setCurrent: (value: number) => void;
  setRoomCurrent: (value: number) => void;
  setTotal: (value: number) => void;
  setRoomTotal: (value: number) => void;
}

export const WebContext = createContext<WebContextProps>({
  current: 1,
  roomCurrent: 1,
  total: 0,
  roomTotal: 0,
  setCurrent: () => {},
  setRoomCurrent: () => {},
  setTotal: () => {},
  setRoomTotal: () => {},
  pillarPopupData: { title: "", description: "" },
  isOpenPillarPopup: false,
  isOpenPopUpForm: false,
  setIsOpenPopUpForm: () => {},
  setPillarPopupData: () => {},
  setIsOpenPillarPopup: () => {},
});

interface WebProviderProps {
  children: React.ReactNode;
}
export const WebProvider: React.FC<WebProviderProps> = ({ children }) => {
  const [current, setCurrent] = useState(1);
  const [total, setTotal] = useState(0);
  const [roomCurrent, setRoomCurrent] = useState(1);
  const [roomTotal, setRoomTotal] = useState(0);
  const [pillarPopupData, setPillarPopupData] = useState<{
    title: string;
    description: string;
  }>({ title: "", description: "" });
  const [isOpenPillarPopup, setIsOpenPillarPopup] = useState(false);
  const [isOpenPopUpForm, setIsOpenPopUpForm] = useState(false);




  const value = {
    current,
    roomCurrent,
    total,
    roomTotal,
    setCurrent,
    setRoomCurrent,
    setTotal,
    setRoomTotal,
    pillarPopupData,
    setPillarPopupData,
    isOpenPillarPopup,
    setIsOpenPillarPopup,
    isOpenPopUpForm,
    setIsOpenPopUpForm
  };
  return <WebContext.Provider value={value}>{children}</WebContext.Provider>;
};

export const useWebContext = () => {
  const context = useContext(WebContext);
  if (!context) {
    throw new Error("useWebContext must be used within a WebProvider");
  }
  return context;
};
