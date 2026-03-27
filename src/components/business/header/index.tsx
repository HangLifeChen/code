'use client';
import { memo, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Drawer, DrawerContent, DrawerHeader, DrawerBody } from '@heroui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Dropdown, Modal, Img } from '@/components/common';
import { resourceLinks, cn } from '@/utils';
import { navList, userMenuOptions, navListPc, menuOptionsResources, MenuOptionsOpenCompute } from './constDatas';
import './index.scss'

export const Header = memo(() => {

  const [headerVisible, setHeaderVisible] = useState(true);
  const [logoutVisible, setLogoutVisible] = useState(false);

  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [openLink, setOpenLink] = useState(false);
  const [navMenu, setNavMenu] = useState(navList);
  const router = useRouter();

  const handleScroll = e => {
    if (e.deltaY > 2) {
      setHeaderVisible(false);
    } else if (e.deltaY < -2) {
      setHeaderVisible(true);
    }
  };

  const handleAiMenuResources = (key: (typeof menuOptionsResources)[number]['value']) => {
    const action = {
      docs: () => window.open(resourceLinks.docs),
      github: () => window.open(resourceLinks.nebulaiNetwork),
      brandKit: () => window.open(resourceLinks.brandKit),
    }[key];

    action?.();
  };

  const handleAiMenuOpenCompute = (key: (typeof MenuOptionsOpenCompute)[number]['value']) => {
    const action = {
      workerNode: () => router.push(resourceLinks.workerNode),
      verifierNode: () => router.push(resourceLinks.verifierNode),
      delegateEsNEB: () => router.push(resourceLinks.delegateEsNEB),
      redeem: () => router.push(resourceLinks.redeem),
      compute: () => router.push(resourceLinks.compute),
      dashboard: () => router.push(resourceLinks.dashboard),
    }[key];
    action?.();
  }
  const renderNavItem = item => {
    const { key, label, value } = item;
    const isCustom = [resourceLinks.openCompute].includes(value);
    const isDrop = label == "drop" ? true : false;
    return (
      <li key={key || label} className='flex items-center px-[20px] '>
        {item.type ? (
          <Button
            type='link'
            color='default'
            href={value}
            className={'text-[rgba(255,255,255,0.4)]'}
          >
            <div
              className='cursor-pointer flex justify-center items-center animate-shake text-primary font-bold'
            >
              <img className='w-[16px] translate-y-[-5px]  mr-[8px]' src='/common/open_compute_nav.gif' />
              Final Test
            </div>
          </Button>
        ) : isCustom ? (
          label
        ) : (
          <Button
            type='link'
            color='default'
            href={value}
            className='text-[rgba(255,255,255,0.4)]'
          >
            {
              label == "OpenCompute" ? <Dropdown className='mt-[11px]' options={MenuOptionsOpenCompute} onAction={handleAiMenuOpenCompute as any}>
                {label}
              </Dropdown> :

                <Dropdown options={menuOptionsResources} onAction={handleAiMenuResources as any} >
                  <div className="h-12 overflow-hidden group cursor-pointer text-[--common-white-four] hover:text-white">
                    <div className="duration-300 group-hover:-translate-y-12">
                      <div className="h-12 flex items-center justify-center">Resources</div>
                      <div className="h-12 flex items-center justify-center">Resources</div>
                    </div>
                  </div>
                </Dropdown>
            }

          </Button>
        )
        }
      </li>
    );
  };

  const renderMenuTree = (treeList, options) => {
    const { isTop, onClose } = options;

    return treeList.map(item => {
      const { key, label, value, children, unfold } = item;
      const hasChildren = !!children?.length;

      return (
        <div key={key || value} className='pl-[20px]'>
          <Button
            className='justify-start text-[rgba(255,255,255,0.8)] mt-[10px] w-full'
            type='link'
            href={value}
            onClick={() => {
              if (hasChildren) {
                item.unfold = !unfold;
                setNavMenu([...navMenu]);
              } else {
                onClose?.();
              }
            }}
          >
            <div
              className={cn(
                'flex w-full items-center',
                isTop ? 'justify-between' : 'justify-start',
              )}
            >
              {label}
              {((hasChildren || isTop) && (hasChildren)) && (
                <img
                  className={cn('size-[12px] duration-300 ml-[3px] mt-[1px]', unfold ? '-rotate-0' : '-rotate-90')}
                  src='/common/nav_unfold.svg'
                />
              )}
            </div>
          </Button>
          <AnimatePresence>
            {unfold && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {renderMenuTree(children, { ...options, isTop: false })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    });
  };

  const renderMobileMenu = () => {
    return (
      <Drawer
        classNames={{
          closeButton: 'size-[50px] flex justify-center items-center text-[24px]',
        }}
        placement='right'
        isOpen={mobileMenuVisible}
        onOpenChange={setMobileMenuVisible}
      >
        <DrawerContent className=' max-w-[80vw] w-[80vw]'>
          {onClose => (
            <>
              <DrawerHeader className='flex flex-col gap-1'>
                <img className='w-[120px]' src='/home/logo.svg' />
              </DrawerHeader>
              <DrawerBody className=' pl-0'>
                {renderMenuTree(navMenu, { onClose, isTop: true })}
              </DrawerBody>
            </>
          )}
        </DrawerContent>
      </Drawer>
    );
  };



  useEffect(() => {
    document.body.addEventListener('wheel', handleScroll, {
      passive: false,
    });

    return () => {
      document.body.removeEventListener('wheel', handleScroll);
    };
  }, []);

  return (
    <>
      <div
        className={cn(
          'lg:w-[1200px] lg:left-[50%] lg:translate-x-[-50%] lg:rounded-full lg:px-[28px] lg:border border-b-1 px-[12px] justify-between w-full border-[rgba(255,255,255,0.1)] duration-500 fixed z-[99] flex items-center h-[65px] bg-[#17191A] text-[rgba(255,255,255,0.4)]',
          headerVisible ? 'top-[0] lg:top-[40px]' : '-top-[70px]',
        )}
      >
        {/* phone */}
        <div className='lg:hidden'>
          <img src='/common/mobile_menu.svg' onClick={() => setMobileMenuVisible(true)} />
          {renderMobileMenu()}
        </div>

        <a href='/' className='lg:static lg:translate-x-0 absolute left-[50%] translate-x-[-50%]'>
          <img className='lg:w-[164px] w-[120px]' src='/home/logo.svg' />
        </a>
        <ul className='lg:flex hidden'>{navListPc.map(renderNavItem)}</ul>
        {/* {renderUserInfo()} */}
      </div>

    </>
  );
});
