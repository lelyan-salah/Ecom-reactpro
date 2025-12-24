import Button from "../../buttons/Button";
import ArrowLeft from "@/assets/icons/arrow-left.png";
import ArrowRight from "@/assets/icons/arrow-right.png";

function ArrowControls() {
  return (
    <div className="flex gap-2">
      <Button variant="secondary" size="icon">
        <img src={ArrowLeft} alt="Previous" className="w-6 h-6" />
      </Button>

      <Button variant="secondary" size="icon">
        <img src={ArrowRight} alt="Next" className="w-6 h-6" />
      </Button>
    </div>
  );
}

export default ArrowControls;
