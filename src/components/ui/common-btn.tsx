
const CommonBtn = ({ content }: { content: string }) => {
    return (
        <div className="px-5 py-[9px] text-[15px] font-bold bg-primary flex gap-1 items-center rounded-[70px] text-black">
            <img
                width={20}
                height={20}
                src="/agentHub/add.svg"
                alt="add"
            />
            {content}
        </div>
    )
};

export default CommonBtn;