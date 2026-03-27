import Link from 'next/link';
import { resourceLinks } from '@/utils';
import { Children } from 'react';

export const userMenuOptions = [
  {
    value: 'profile' as const,
    label: (
      <>
        <img src='/userCenter/profile_icon.svg' className='mr-[10px]' />
        Profile
      </>
    ),
  },
  {
    isShow: true,
    value: 'email' as const,
    label: (
      <>
        <img src='/userCenter/email.svg' className='mr-[10px]' />
        Link Email
      </>
    ),
  },
  {
    value: 'logout' as const,
    label: (
      <>
        <img src='/userCenter/logout_icon.svg' className='mr-[10px]' />
        Log out
      </>
    ),
  },
];

export const menuOptionsResources = [
  {
    value: 'docs' as const,
    label: (
      <>
        <img src='/home/newImg/bann1.png' className='mr-[10px]' />
        Docs
      </>
    ),
  },
  {
    value: 'github' as const,
    label: (
      <>
        <img src='/home/newImg/bann2.png' className='mr-[10px]' />
        Github
      </>
    ),
  },
  {
    value: 'brandKit' as const,
    label: (
      <>
        <img src='/home/newImg/bann3.png' className='mr-[10px]' />
        Brand Kit
      </>
    ),
  },
];


export const MenuOptionsOpenCompute = [
  {
    value: 'workerNode' as const,
    label: (
      <>
        <img src="/userCenter/new-OpenCompute/workerNode-white.svg" className="mr-[10px]" />
        Worker Node
      </>
    ),
  },
  {
    value: 'verifierNode' as const,
    label: (
      <>
        <img src='/userCenter/new-OpenCompute/verifierNode.svg' className='mr-[10px]' />
        Verifier Node
      </>
    ),
  },
  {
    value: 'delegateEsNEB' as const,
    label: (
      <>
        <img src='/userCenter/new-OpenCompute/delegateEsNEB.svg' className='mr-[10px]' />
        Delegate esNEB
      </>
    ),
  },
  {
    value: 'redeem' as const,
    label: (
      <>
        <img src='/userCenter/new-OpenCompute/redeem.svg' className='mr-[10px]' />
        Redeem
      </>
    ),
  },
  // {
  //   value: 'compute' as const,
  //   label: ( 
  //     <div  className='bg-[#101112] w-full p-[10px] m-[0]  text-[rgba(255,255,255,0.2] relative flex relative  items-center pointer-events-none'>
  //       <div className='bg-[#101112] w-[187px] h-[40px] rounded-[10px]  absolute top-[-10px] left-[-17px]  '></div>

  //       <span className='text-[rgba(255,255,255,0.4] text-[11px] bg-[#2C2A2A] absolute right-[-15px] top-[0px] border border-[rgba(255,255,255,0.15)] backdrop-blur-[4px] rounded-full  px-[6px]'>Soon</span>
  //      <div className='flex items-center absolute left-[0px] z-10'>
  //           <img src='/userCenter/new-OpenCompute/compute.svg' className='mr-[10px]' />
  //          Compute
  //       </div>
  //     </div>
  //   ),
  //   isDisabled: true, 
  // },
];


export const navListPc = [

  // {
  //   label: 'drop',
  //   value: "drop",
  // },
  {
    label: 'Resources',
    value: "",
    istype: true
  },
];

export const navList = [
  {
    label: 'Resources',
    children: [
      {
        label: 'Docs',
        value: resourceLinks.docs,
      },
      {
        label: 'Github',
        value: resourceLinks.github,
      },
      {
        label: 'Brand Kit',
        value: resourceLinks.brandKit,
      },
    ]
  },
  // {
  //   label: 'Requests',
  //   value: resourceLinks.request,
  // },
  // {
  //   label: 'Agent Hub',
  //   value: resourceLinks.agentHub,
  // },
  // {
  //   label: 'Agent Space',
  //   value: resourceLinks.agentSpace,
  // },
  // {
  //   label: 'FAQs',
  //   value: resourceLinks.question,
  // },
];
