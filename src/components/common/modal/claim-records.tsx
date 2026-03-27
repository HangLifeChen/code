"use client";
import { useEffect, useRef, useState } from "react";
import ClaimModal from "./dialog";
import RollButton from "../button/roll-btn";
import { cn, formatTimestamp, request } from "@/utils";
import { useWriteTokenContract } from "@/hooks";
import { PaginationWithBtns } from "@/components/common/pagination";

interface Props {
  openRecord: boolean;
  setOpenRecord: (flag: boolean) => void;
  type: ClaimType,
  // refetch?: () => void
}

type ClaimType = 'claim_worker_reward' | 'claim_delegate_reward' | 'claim_farm_task_reward' | 'claim_verifier_reward'
interface ICommentList {
  count: number;
  list: any[]
}

const ClaimRecords = (props: Props) => {
  const { openRecord, setOpenRecord, type } = props;

  const [isLoadingRecords, setIsLoadingRecords] = useState(false);
  const [recordList, setList] = useState<ICommentList>({ count: 0, list: [] });
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});

  const {
    mintToken,
    isConfirmed
  } = useWriteTokenContract();

  const setButtonLoading = (uid: string, index: number, value: boolean) => {
    setLoadingMap(prev => ({ ...prev, [`${uid}_${index}`]: value }));
  };

  const getButtonLoading = (uid: string, index: number) => {
    return !!loadingMap[`${uid}_${index}`];
  };

  const getClaimRecord = async (flag = false) => {
    flag && setIsLoadingRecords(true)
    const { code, data } = await request.post('/open_compute/list_tx_signature', {
      cur_page: 1,
      page_size: 5,
      tx_type: type
    }
    );
    if (code == 0) {
      setList(data);
      flag && setIsLoadingRecords(false)
    }
  }

  const getList = async (page: number = 1) => {
    const { code, data } = await request.post('/open_compute/list_tx_signature', {
      cur_page: page,
      page_size: 5,
      tx_type: type
    }
    );
    if (code == 0) {
      setList(data);
    }
  }


  const retryClaim = async (item: any, index: number) => {

    setButtonLoading(item.uid, index, true);
    const res = await mintToken(type, item, '', true)

    if (res) {
      setTimeout(() => {
        setButtonLoading(item.uid, index, false);
      }, 15 * 1000);
    }
  }

  useEffect(() => {
    getClaimRecord(true);

    const timer = setInterval(() => {
      getClaimRecord();
    }, 15 * 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  return (

    <ClaimModal openDia={openRecord} setOpenDia={setOpenRecord} maxWidth="718px">
      <div className="lg:px-[50px] lg:py-[30px] px-4 py-6 flex flex-col gap-[26px] items-center relative min-h-[520px]">

        <img onClick={() => setOpenRecord(false)} src="/openCompute/close.png" alt="" className="size-[16px] cursor-pointer absolute right-6 top-6" />

        <span className="lg:text-2xl text-[19px] text-white font-semibold">Claim Records</span>

        {
          isLoadingRecords ? <div className="flex-1 flex justify-center items-center">
            loading...
          </div>
            : (
              recordList.list.length > 0 ? (
                <div className="flex flex-col lg:gap-[18px] gap-[10px] w-full">
                  <div className="grid grid-cols-12 px-5 lg:text-base text-[11px]">
                    <div className="col-span-3 grid-cols-subgrid text-start text-[--common-white-six] font-medium">Date</div>
                    <div className="col-span-4 grid-cols-subgrid text-start text-[--common-white-six] font-medium text-nowrap">Claimed esNEB</div>
                    <div className="col-span-3 grid-cols-subgrid text-start text-[--common-white-six] font-medium">Status</div>
                    <div className="col-span-1 grid-cols-subgrid text-start text-[--common-white-six] font-medium">Action</div>
                  </div>
                  <div className="flex flex-col gap-[14px]">
                    {
                      recordList.list.map((item, index) => {
                        let status = item.timestamp + 120 <= (Date.now() / 1000)
                        const isLoading = getButtonLoading(item.uid, index);
                        return (

                          <div key={item.id} className="bg-[rgba(255,255,255,0.06)] rounded-2xl grid grid-cols-12 lg:px-5 lg:py-[18px] p-3">
                            <span className="col-span-3 grid-cols-subgrid lg:text-[15px] text-[12px] text-[--common-white-six] flex items-center">{formatTimestamp(item.timestamp)}</span>
                            <div className="col-span-4 grid-cols-subgrid lg:text-base text-c text-[12px] font-bold text-white flex items-center lg:justify-normal justify-center">{item.amount}</div>
                            <div className={
                              cn(
                                "px-2 py-1 w-fit rounded-[33px] lg:text-[15px] text-[12px] font-medium col-span-3 grid-cols-subgrid",
                                item.deleted_at ? 'bg-[rgba(43,246,155,0.20)] text-[#21F1A1]' : status ? 'text-[#FF5258] bg-[rgba(254,87,93,0.20)]' : 'text-[#FAAC2F] bg-[rgba(250,172,47,0.20)]'
                              )
                            }>{item.deleted_at ? 'Success' : (status ? 'Failed' : 'Pending')}</div>

                            <div className="col-span-2 grid-cols-subgrid">
                              {
                                !item.deleted_at && status && (
                                  <RollButton
                                    type="default"
                                    loading={isLoading}
                                    disabled={isLoading}
                                    onClick={() => { !isLoading && retryClaim(item, index) }}
                                    text="Retry"
                                    className="cursor-pointer lg:h-8 lg:w-[78px] w-[50px] h-[26px] flex items-center justify-center rounded-[60px] lg:text-[13px] text-[11px] font-bold text-black"
                                  />
                                )
                              }
                            </div>
                          </div>
                        )
                      })
                    }
                  </div>
                  <div className="w-full flex justify-end">
                    <div className='w-fit'>
                      <PaginationWithBtns
                        totalCount={recordList.count}
                        pageChange={getList}
                        pageSize={5}
                      />
                    </div>
                  </div>

                </div>
              )
                :
                (
                  <div className="flex justify-center pt-20 pb-[90px]">
                    <div className="flex flex-col gap-[18px] items-center">
                      <img src="/openCompute/no-records.png" alt="" className="size-[210px]" />
                      <span className="text-[--common-white-six] text-lg font-medium">No Claim Records</span>
                    </div>
                  </div >
                )
            )
        }
      </div >
    </ClaimModal>
  )
};

export default ClaimRecords;