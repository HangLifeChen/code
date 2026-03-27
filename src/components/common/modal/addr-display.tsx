"use client";
import { useUser } from '@/stores';
import { useDisconnect } from '@reown/appkit/react';


const AddrDisplay = ({ address, needClose = true }: { address: string, needClose?: boolean }) => {

  const { disconnect } = useDisconnect()
  const { logoutUser } = useUser();

  const disconnectWallect = () => {
    disconnect()
    logoutUser()
  }
  return (
    <div className="mt-4 w-full h-12 rounded-xl bg-[rgba(39,230,255,0.06)] flex justify-between items-center px-3">
      <div className="flex items-center gap-2">
        <img src="/login/sol-icon.svg" alt="" className="size-[18px]" />
        <span className="text-[#27E6FF] lg:text-[14px] text-[11px]">{address}</span>
      </div>

      {
        needClose ?
          <img
            onClick={disconnectWallect}
            src="/login/disconnect.svg" alt="" className="size-[20px] cursor-pointer" />
          : <img
            src="/login/linked.svg" alt="" className="size-[14px]" />
      }
      {/* 
      <img
        onClick={disconnectWallect}
        src="/login/disconnect.svg" alt="" className="size-[20px] cursor-pointer" /> */}
    </div>
  )
};

export default AddrDisplay;