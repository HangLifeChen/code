import { cn } from "@/utils";
import "./index.scss"

interface IProps {
  className: string,
  children: React.ReactNode
}
const FlowBtn = ({ className, children }: IProps) => {
  return (
    <div className={
      cn(
        "btn-style",
        className
      )
    }>
      {children}
    </div>
  )
};

export default FlowBtn;