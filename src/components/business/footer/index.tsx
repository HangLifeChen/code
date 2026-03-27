'use client';
import { memo } from 'react';
import { Button } from '@/components/common';
import { shareIcons, relatedLinks ,checkProtocol} from './constDatas';

export const Footer = memo(() => {
  const renderShareIconItem = item => {
    const { name, svg, href } = item;
    return (
      <a
        key={name}
        href={href}
        target='_blank'
        className='flex justify-center items-center border w-[58px] h-[50px] rounded-[12px] border-[rgba(255,255,255,0.2)] mr-[24px] text-[rgba(255,255,255,0.4)] hover:text-[rgba(255,255,255,0.8)] hover:bg-[rgba(255,255,255,0.2)]'
      >
        {svg}
      </a>
    );
  };

  const renderRelatedLinkItem = item => {
    const { title, links } = item;

    return (
      <li key={title} className='xl:ml-[160px] flex-1 flex flex-col '>
        <span className='block mb-[30px] font-bold text-[rgba(255,255,255,0.8)] text-[20px]'>
          {title}
        </span>
        {links.map(linkItem => {
          const { name, link } = linkItem;
          return (
            <Button
              key={name}
              href={link}
              type='link'
              className='justify-start text-[rgba(255,255,255,0.4)] mb-[30px] h-[20px]'
            >
              {name}
            </Button>
          );
        })}
      </li>
    );
  };

  const footerCheckProtocol = () => {
    return (
      <div className='pt-[20px] flex item-center'>
          {
              checkProtocol.map(item => {
                  return (
                      <div className='lg:mr-[70px] mr-[20px] text-[14px] lg:text-[16px]' key={item.name}>
                      {
                         item.link ?  <Button
                            key={item.name}
                            href={item?.link}
                            type='link'
                            className='justify-start text-[rgba(255,255,255,0.4)] mb-[30px] h-[20px]  text-[14px] lg:text-[16px]'
                          >
                            {item.name}
                          </Button> : <span className='text-[rgba(255,255,255,0.4)] text-[15px]'>{item.name}</span>
                      }
                      </div>
                  )
              })
          }
      </div>
    )
  }


  return (
    <div className='xl:pb-[10px] pt-[50px] px-[12px] w-full bg-black z-80 sticky '>
      <div className='xl:w-[1200px] xl:flex-row w-full mx-auto flex flex-col justify-between'>
        <div className='w-full'>
          <img src='/home/logo.svg' />
          <div className='flex mt-[62px]'>{shareIcons.map(renderShareIconItem)}</div>
        </div>

        <ul className='xl:mt-0 mt-[70px] flex'>{relatedLinks.map(renderRelatedLinkItem)}</ul>
      </div>

      <div className='border-t border-t-[rgba(255,255,255,0.2)] lg:w-[1200px] mx-auto  '>
        {footerCheckProtocol()}
      </div>
    </div>
  );
});
