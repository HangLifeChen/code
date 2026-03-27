import { request } from "@/utils/request";
import { BN } from "@project-serum/anchor";
import BigNumber from "bignumber.js";

interface IResponse {
  code: number;
  data: any;
}

export const getAppInfoProfile = async (payload): Promise<IResponse> => {
  const res = await request.get('/api/front/get/aibot/profile', payload);
  return res
}


export const getAppChatOpen = async (payload): Promise<IResponse> => {
  const res = await request.post(`/api/front/get/aibot/open`, payload);
  return res
}


export const getAppChatMessage = async (payload): Promise<IResponse> => {
  const res = await request.post(`/api/front/get/aibot/chat`, payload);
  return res
}


export const seedFeedback = async (payload): Promise<IResponse> => {
  const res = await request.post(`/open_compute/new/report`, payload);
  return res
}

// step1 my verifier
export const getStep1 = async (payload): Promise<IResponse> => {
  const res = await request.post(`/open_compute/verifier/create`, payload);
  return res
}

// step4
export const getVerifier = async (payload): Promise<IResponse> => {
  const res = await request.get(`/open_compute/verifier/get`, payload);
  return res
}

// update
export const getVerifierUpdate = async (payload): Promise<IResponse> => {
  const res = await request.post(`/open_compute/verifier/update`, payload);
  return res
}

// /open_compute/verifier/get_dashborad
export const getVerifierDashboard = async (payload): Promise<IResponse> => {
  const res = await request.get(`/open_compute/verifier/get_dashborad`, payload);
  return res
}

// list_tx_signature dashboard
export const getDashboardListsignature = async (payload): Promise<IResponse> => {
  const res = await request.post(`/open_compute/list_tx_signature`, payload);
  return res
}

// getAppid
export const getAppIdFn = async (payload): Promise<IResponse> => {
  const res = await request.get(`/open_compute/verifier/device/appid`, payload);
  return res
}

// redeem module
export const queryReward = async () => {

  // const env = process.env.NEXT_PUBLIC_SOL_NET;
  // const rpcEndpoint = env === "mainnet"
  // let release_day = rpcEndpoint ? 180 : 3

  const { code, data } = await request.get('/open_compute/redeem/get_redeem')
  if (code !== 0) {
    return
  }
  const {
    day_index,
    reward_array,
    // now_day_release,
    release_day,
    total_vault,
    s_now,
    time_last,
    vault_amount,
    v_vault_amount,
    s_delegator,
    vault_wait_claim
  } = data;
  let finalReward,
    sTime,
    now_day_release,
    lastTime;

  const now_time = Math.floor(Date.now() / 1000);
  let now_day_index = Math.floor((now_time / 86400) % release_day);
  if (day_index != now_day_index) {
    let duration;
    if (day_index < now_day_index) {
      duration = Math.floor(now_day_index - day_index);
    } else {
      duration = Math.floor(release_day - day_index + now_day_index);
    }
    let sum_of_release = new BN(0);
    let i = day_index + 1;
    while (true) {
      sum_of_release = sum_of_release.add(new BN(reward_array[(i % release_day)]));
      reward_array[(i % release_day)] = 0;
      i += 1;
      if (i > day_index + duration) {
        break;
      }
    }
    now_day_release = new BN(sum_of_release).div(new BN(86400)).toNumber();
    // day_index = now_day_index;
    if (total_vault !== 0) {
      var tmp1 = new BN(now_time) - time_last;
      var tmp2 = new BN(now_day_release * tmp1).div(total_vault).toNumber();
      sTime = s_now + tmp2;
    } else {
      sTime = 0;
    }
    lastTime = new BN(now_time);
  }
  if (vault_amount != 0 || v_vault_amount != 0) {
    const tmp1 = new BigNumber(now_time).minus(new BigNumber(lastTime));
    sTime = s_now + new BigNumber(now_day_release)
      .multipliedBy(tmp1)
      .dividedBy(new BigNumber(total_vault))
      .toNumber();
    const tmp3 = new BigNumber(vault_amount)
      .plus(new BigNumber(v_vault_amount));
    if ((s_now - s_delegator) !== 0) {
      const tmp4 = tmp3.multipliedBy(
        new BigNumber(s_now - s_delegator)
      );
      finalReward = new BigNumber(vault_wait_claim).plus(tmp4).toNumber();
    }
  }
  console.log("---------", finalReward)
  return finalReward || 0
}

export const queryRedeemClaim = async (addr: string) => {

  try {
    const { code, data } = await request.get(`/open_compute/redeem/get_redeem`);
    if (code !== 0) return;
    const {
      ongoing_redeem,
      end_time,
      redeem_wait_claim,
      start_time
    } = data;
    let waitClaim;
    const now_time = Math.floor(Date.now() / 1000);

    if (ongoing_redeem !== 0) {
      if (end_time <= now_time) {
        waitClaim =
          redeem_wait_claim + ongoing_redeem;
      } else {
        const new_wait_claim =
          (ongoing_redeem *
            ((now_time - start_time) /
              (end_time - start_time)));
        waitClaim = redeem_wait_claim + new_wait_claim;
      }
    }

    return waitClaim.toFixed(2) || 0;
  } catch (err) {
    console.error("queryRedeemClaim error:", err);
    return 0;
  }
}

export const userRedeemInfoProgress = async (addr: string) => {

  // const user_redeem_info: any = await program.account.userRedeemInfo.fetchNullable(userRedeemInfo);
  const { code, data } = await request.get(`/open_compute/redeem/get_redeem`);
  if (code !== 0) {
    return { endTime: 0, ongoingRedeem: 0 };
  };
  const { ongoing_redeem, redeem_wait_claim, end_time } = data;


  const ongoingRedeem =
    ongoing_redeem +
    redeem_wait_claim;
  const endTime = end_time;
  return {
    ongoingRedeem: Number(ongoingRedeem.toFixed(2)),
    endTime,

  };
};

export const queryAPY = async () => {

  try {
    const { code, data } = await request.get(`/open_compute/redeem/get_redeem`);
    if (code !== 0) return;
    const { total_vault, now_day_release } = data;
    const totalVault = total_vault;
    if (totalVault === 0) {
      return "0%";
    }
    const one_day_release = now_day_release * 86400;
    const apy = Math.pow(1 + one_day_release / totalVault, 365) - 1;
    return formatAPY(apy);
  } catch (err) {
    console.log(err);
    return "0%";
  }
}
const formatAPY = async (value: number) => {
  if (!value || value <= 0) return "0.00%";
  if (value.toString().includes("e")) {
    return Number(value).toExponential(2) + "%";
  }
  return (value * 100).toFixed(2) + "%";
}

export const sendSignature = async (
  signature: string,
  type: string,
  addr: string,
  amount?: number,
  target_verifier = ''
): Promise<boolean> => {

  const isDelegator = ['delegator_stake', 'delegator_unstake', 'claim_delegator_unstake'].includes(type);

  const data = {
    ...(amount && { amount }),
    ...(amount && isDelegator && { target_verifier }),
  };

  const { code } = await request.post('/open_compute/transaction/confirm', {
    signature,
    type,
    address: addr,
    data,
  });

  return code === 0;
};
