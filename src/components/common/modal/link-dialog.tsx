
"use client";

import { useRef, useState } from "react";
import {
  ModalContent,
  Modal as HeroModal,
  type ModalProps as HeroModalProps,
} from '@heroui/react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { addToast, Button as HeroButton } from '@heroui/react';
import AddrDisplay from "./addr-display";
import { cn, request } from "@/utils";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useUser } from "@/stores";
import { getSession, signIn } from "next-auth/react";
import { usePathname } from "next/navigation";
import Cookies from 'js-cookie';

const formSchema = z.object({
  email: z.string(),
  verificationCode: z.string({
    required_error: "verificationCode is required",
  }).min(1, 'verificationCode cannot be empty'),
});

interface IProps {
  addr?: string
  setOpenDia?: (flag: boolean) => void
  setCompleted?: (flag: boolean) => void
  openLink: boolean
  setOpenLink: (flag: boolean) => void
  hideCloseButton: boolean
}

export const LinkEmail = ({ addr, setOpenDia, setCompleted, openLink, setOpenLink, hideCloseButton }: IProps) => {


  const [sendCodeTime, setSendCodeTime] = useState(0);
  const [turnstileVisible, setTurnstileVisible] = useState(false);
  const { fetchUserInfo, messageOperate } = useUser();
  const [isSending, setIsSending] = useState(false);
  const pathname = usePathname();

  const handleClick = async () => {
    Cookies.set('bind_token', localStorage.getItem('loginToken'), {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: new Date(Date.now() + 5 * 60 * 1000),
      path: '/',
    });

    messageOperate("set");
    await signIn('google', { callbackUrl: pathname });

    // getSession().then((res: any) => { console.log(res.loginData) });
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      verificationCode: "",
    },
  });

  const handleSendCode = async loginData => {
    const updateTime = time => {
      const currentTime = time - 1;
      setSendCodeTime(currentTime);
      if (currentTime == 0) {
        setIsSending(false);
      }
      if (currentTime > 0) setTimeout(updateTime, 1000, currentTime);
    };

    updateTime(60 + 1);
    const res = await request.post('/api/front/bind/email', loginData);
    addToast({ title: res.text, color: 'success' });
  };

  const handleTurnstile = async () => {
    if (isSending) return;
    if (!window.turnstile) return;
    const value = form.getValues("email");
    if (!value) {
      form.setError("email", {
        type: "required",
        message: "Email is required",
      })
      return
    }

    setTurnstileVisible(true);
    setIsSending(true);
    setTimeout(() => {
      window.turnstile.render('.turnstile-wrap', {
        sitekey: '0x4AAAAAABfAywETeKi_ECvU',
        theme: 'dark',
        size: "flexible",
        callback: token => {
          handleSendCode({
            email: value,
            turnstile_token: token,
          });
          setTurnstileVisible(false);
        },
        errorCallback: () => {
          addToast({ title: 'Verification failed, please try again.', color: 'warning' });
          setTurnstileVisible(false);
        },
      });
    }, 100);
  };

  const bindEmail = async (values: z.infer<typeof formSchema>) => {

    const res = await request.post('/api/front/bind/auth_email', {
      email: values.email,
      auth_code: values.verificationCode
    })
    if (res.code == 0) {
      setOpenDia?.(false);
      setOpenLink(false);
      fetchUserInfo();
      setCompleted?.(true);
      addToast({ title: "Email linked successfully.", color: "success" });
    } else {
      addToast({ title: "Email linked failed" });
    }
  }

  //  "!w-[582px] max-w-[582px] pt-[40px] px-[46px] pb-[50px] gap-0 !rounded-3xl border border-primary overflow-hidden bg-[#1D1E1F]",

  return (
    <>
      <HeroModal
        isDismissable={false}
        isKeyboardDismissDisabled
        hideCloseButton={hideCloseButton}
        placement='center'
        // classNames={{
        //   header: 'pt-[40px]',
        //   body: '!rounded-3xl px-[46px]',
        // }}
        size='2xl'
        isOpen={openLink}
        onOpenChange={setOpenLink}
      >
        <ModalContent
          style={{
            maxWidth: '582px',
            padding: '20px 46px 50px 46px',
            borderRadius: '24px',
            margin: '0px',
            overflow: 'hidden',
            backgroundColor: '#1D1E1F'
          }}
        >
          <div className="flex flex-col">
            <div className="w-full text-center text-white text-xl font-semibold">
              Link Email
            </div>

            {
              addr && <AddrDisplay address={addr} needClose={false} />
            }

            <div className="mt-10">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(bindEmail)} className=" w-full">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel className="text-base font-medium">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter Email" {...field} className="w-full bg-black !h-14 !rounded-xl placeholder:text-[rgba(255,255,255,0.40)]" />
                        </FormControl>
                        {/* <FormMessage /> */}
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="verificationCode"
                    render={({ field }) => (
                      <FormItem className="w-full mt-6">
                        <FormLabel className="text-base font-medium">Verification Code</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <HeroButton
                              color={!!sendCodeTime ? 'default' : 'primary'}
                              className='absolute top-1/2 -translate-y-1/2 right-4 rounded-full h-[30px] font-bold'
                              disabled={!!sendCodeTime}
                              onPress={handleTurnstile}
                            >
                              {sendCodeTime ? `${sendCodeTime} s` : 'Send'}
                            </HeroButton>
                            <Input placeholder="Verification Code" {...field} className="bg-black !h-14 !rounded-xl placeholder:text-[rgba(255,255,255,0.40)]" />
                          </div>

                        </FormControl>
                        {/* <FormMessage /> */}
                      </FormItem>
                    )}
                  />

                  {turnstileVisible && (
                    <div className='!w-full h-[80px] mt-3 turnstile-wrap z-[999]'></div>
                  )}

                  <div className="mt-[26px]">
                    <Button
                      type='submit'
                      className='group overflow-hidden w-full h-12 bg-primary rounded-[100px] cursor-pointer flex justify-center items-center text-[16px] font-bold text-[#000]'
                    >
                      <div className='duration-200 h-full group-hover:translate-y-[-100%]'>
                        <div className='h-full flex items-center'>Link</div>
                        <div className='h-full flex items-center'>Link</div>
                      </div>
                    </Button>
                  </div>
                </form>
              </Form>

              <div className="flex flex-col gap-4 mt-4">
                <div className="flex items-center gap-3 px-3">
                  <div className="h-[1px] flex-1 bg-[rgba(255,255,255,0.1)]"></div>
                  <span className='text-[--common-white-four] text-sm'>
                    Or continue with
                  </span>
                  <div className="h-[1px] flex-1 bg-[rgba(255,255,255,0.1)]"></div>
                </div>

                <div
                  className='cursor-pointer border border-[--common-white-one] bg-[rgba(255,255,255,0.05)] w-full rounded-full h-[48px] flex items-center justify-center gap-[10px]'
                  onClick={handleClick}
                >
                  <img src='./login/google_icon.svg' />
                  <span className="text-[--common-white-six] font-bold text-[15px]">Google</span>
                </div>
              </div>
            </div>
          </div>

        </ModalContent>
      </HeroModal>

    </>
  );
};

