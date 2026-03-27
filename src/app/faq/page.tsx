'use client';
import { Accordion, AccordionItem } from '@heroui/react';
import { Button } from '@/components/common';
import { resourceLinks } from '@/utils';
import { questionList } from './constDatas';
import './page.scss';
export default function Page() {
  const renderDiscordIcon = () => {
    return (
      <svg
        className='mr-[12px]'
        xmlns='http://www.w3.org/2000/svg'
        width='21'
        height='16'
        viewBox='0 0 21 16'
        fill='none'
      >
        <path
          fill='currentColor'
          d='M17.2534 1.79384C17.248 1.78328 17.239 1.77501 17.2282 1.7705C15.9693 1.18739 14.6409 0.771583 13.2761 0.533491C13.2637 0.531163 13.2509 0.532842 13.2395 0.538289C13.2281 0.543735 13.2187 0.552672 13.2127 0.563828C13.0318 0.895296 12.8676 1.23577 12.7207 1.58395C11.2495 1.35848 9.75308 1.35848 8.28194 1.58395C8.13406 1.23489 7.96723 0.894327 7.78218 0.563828C7.77583 0.552914 7.76638 0.544183 7.75505 0.538772C7.74372 0.533361 7.73103 0.531521 7.71865 0.533491C6.35374 0.771083 5.02523 1.18692 3.76658 1.77054C3.7558 1.77515 3.74671 1.78302 3.74056 1.79307C1.22349 5.58812 0.533971 9.28986 0.872226 12.9458C0.873177 12.9547 0.875904 12.9634 0.880243 12.9713C0.884583 12.9791 0.890447 12.9861 0.897486 12.9916C2.36315 14.0872 4.00251 14.9236 5.74562 15.4649C5.75789 15.4686 5.771 15.4684 5.78318 15.4644C5.79536 15.4604 5.80602 15.4527 5.81374 15.4423C6.18812 14.928 6.51985 14.3834 6.80555 13.8141C6.80948 13.8062 6.81172 13.7977 6.81213 13.7889C6.81254 13.7802 6.81111 13.7714 6.80793 13.7633C6.80475 13.7551 6.7999 13.7478 6.79369 13.7416C6.78748 13.7355 6.78006 13.7308 6.77191 13.7278C6.24879 13.5257 5.74236 13.2821 5.25735 12.9993C5.24854 12.994 5.24115 12.9867 5.23581 12.9779C5.23047 12.9691 5.22737 12.9591 5.22676 12.9488C5.22616 12.9385 5.22808 12.9282 5.23235 12.9188C5.23662 12.9095 5.24311 12.9013 5.25125 12.8951C5.35301 12.8181 5.45485 12.738 5.55202 12.6571C5.56066 12.6499 5.5711 12.6453 5.58219 12.6438C5.59327 12.6423 5.60455 12.644 5.61476 12.6486C8.79222 14.1127 12.2323 14.1127 15.3721 12.6486C15.3823 12.6437 15.3937 12.6418 15.405 12.6432C15.4162 12.6446 15.4269 12.6491 15.4356 12.6564C15.5329 12.7372 15.6347 12.8181 15.7372 12.8951C15.7454 12.9012 15.7519 12.9093 15.7562 12.9187C15.7606 12.928 15.7626 12.9383 15.762 12.9486C15.7615 12.9589 15.7585 12.9689 15.7532 12.9777C15.7479 12.9866 15.7406 12.994 15.7318 12.9993C15.2479 13.2845 14.741 13.5279 14.2166 13.727C14.2084 13.7301 14.201 13.735 14.1948 13.7412C14.1887 13.7474 14.1839 13.7549 14.1808 13.7631C14.1776 13.7713 14.1763 13.7801 14.1768 13.7889C14.1772 13.7977 14.1795 13.8062 14.1835 13.8141C14.474 14.3803 14.8053 14.9242 15.1746 15.4414C15.1821 15.452 15.1927 15.46 15.2049 15.4642C15.2171 15.4684 15.2304 15.4686 15.2427 15.4648C16.9889 14.9253 18.6312 14.0889 20.0987 12.9916C20.1058 12.9863 20.1118 12.9796 20.1161 12.9718C20.1205 12.964 20.1231 12.9554 20.1239 12.9465C20.5289 8.71993 19.446 5.04852 17.2534 1.79384ZM7.28008 10.7197C6.32343 10.7197 5.53518 9.83336 5.53518 8.74483C5.53518 7.6563 6.30814 6.7699 7.28008 6.7699C8.25961 6.7699 9.04024 7.664 9.02495 8.74476C9.02495 9.83336 8.25195 10.7197 7.28008 10.7197ZM13.7315 10.7197C12.7749 10.7197 11.9866 9.83336 11.9866 8.74483C11.9866 7.6563 12.7596 6.7699 13.7315 6.7699C14.7111 6.7699 15.4917 7.664 15.4764 8.74476C15.4764 9.83336 14.7111 10.7197 13.7315 10.7197Z'
        />
      </svg>
    );
    
  };

  const renderItemIcon = () => {
    return (
      <div className='lg:mr-[40px] mr-[20px] item-icon flex relative'>
        <span className='symbol-1'></span>
        <span className='symbol-2'></span>
      </div>
    );
  };

  const renderQuestion = (item, index) => {
    return (
      <Accordion key={index} selectionMode='multiple' className='lg:pl-[60px] pl-[35px]'>
        {item.children.map((childItem, childIndex) => {
          return (
            <AccordionItem
              classNames={{
                title: ' lg:text-[18px] text-[16px] font-normal',
                content:
                  'lg:text-[16px] lg:pb-[22px] lg:pb-[12px] text-[14px] pt-0 text-[rgba(255,255,255,0.6)]',
                trigger: 'py-[20px]',
              }}
              key={childIndex}
              title={childItem.title}
            >
              {childItem.desc}
            </AccordionItem>
          );
        })}
      </Accordion>
    );
  };

  return (
    <div className='lg:w-[1200px] lg:px-[0px] px-[12px] w-full mx-auto'>
      <div className='lg:pt-[200px] pt-[100px] flex flex-col items-center text-center  pb-[60px] relative z-0'>
        <img
          src='/question/header_bg.png'
          className='w-full h-full object-cover absolute -z-10 top-0 left-0'
        />

        <h2 className='lg:text-[54px] text-[24px]'>
          Frequently Asked <br /> Questions
        </h2>
        <p className='lg:text-[19px] text-[16px] text-[rgba(255,255,255,0.8)] my-[32px]'>
          These are the most commonly asked questions. <br /> Can't find what you're looking for?
        </p>
        <Button
          type='hoverPrimary'
          className='hover:bg-primary hover:!text-[#000] w-[210px] h-[48px] font-normal bg-[#202020] !border-[rgba(255,255,255,0.4)] !text-[#fff]'
          href={resourceLinks.discord}
        >
          {renderDiscordIcon()}
          Chat with us
        </Button>
      </div>


      <div className='lg:w-[900px] w-full question-list-wrap  mx-auto'>
        <Accordion defaultExpandedKeys='all' selectionMode='multiple'>
          {questionList.map((item, index) => {
            return (
              <AccordionItem
                key={index}
                classNames={{
                  title: 'lg:text-[24px] text-[18px]',
                }}
                title={item.title}
                startContent={renderItemIcon()}
                indicator={<></>}
              >
                {renderQuestion(item, index)}
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>

      <div className='lg:w-[1200px] lg:my-[140px] lg:h-[245px] h-[300px] my-[50px] w-full relative z-0 '>
        <img
          className='lg:block hidden absolute -z-10 w-full object-cover rounded-[16px]'
          src='/question/footer_bg.png'
        />
        <img
          className='lg:hidden block absolute -z-10 w-full object-cover rounded-[16px]'
          src='/question/footer_bg_mobile.png'
        />

        <div className='lg:p-[60px] lg:items-start pt-[180px] flex flex-col items-center'>
          <h3 className='lg:text-[36px] text-[20px]'>Join our Community</h3>
          <div className='lg:flex-row flex-col flex'>
            <Button
              href={resourceLinks.discord}
              type='border'
              className='lg:mt-[36px] lg:mr-[24px] mt-[12px] w-[210px] text-primary'
            >
              {renderDiscordIcon()}
              Join Discord
            </Button>

            <Button
              href={resourceLinks.telegram}
              type='border'
              className='lg:mt-[36px] mt-[12px] w-[210px] text-primary'
            >
              <svg
                className='mr-[12px]'
                width='22'
                height='22'
                viewBox='0 0 22 22'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fill='currentColor'
                  d='M21.9349 3.72065L18.753 19.8546C18.5233 20.9893 17.9001 21.2729 17.0144 20.7411L12.1922 16.9469L9.86319 19.3581C9.60076 19.6418 9.40394 19.8546 8.87908 19.8546L9.23992 14.5357L18.1953 5.81274C18.5889 5.42269 18.0969 5.24539 17.6048 5.59998L6.51722 13.1173L1.76071 11.5217C0.710994 11.1671 0.710994 10.387 1.99033 9.85508L20.59 2.08952C21.4757 1.77039 22.2301 2.30228 21.9349 3.72065Z'
                />
              </svg>
              Join Telegram
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
