import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/buttons/Button";
import ControllerMain from "@/assets/images/products/ControllerMain.png";
import ControllerSide1 from "@/assets/images/products/ControllerImg1.png";
import ControllerSide2 from "@/assets/images/products/ControllerImg2.png";
import ControllerSide3 from "@/assets/images/products/ControllerImg3.png";
import ControllerSide4 from "@/assets/images/products/ControllerImg4.png";
import TruckIcon from "@/assets/icons/delivery2.png";
import ReturnIcon from "@/assets/icons/return.png";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(ControllerMain);
  const [quantity, setQuantity] = useState(1);
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return <Container className="py-20 text-center">Loading...</Container>;
  }

  return (
    <Container className="py-16">
      <div className="text-sm text-gray-400 mb-8">
        Account / {product.category} / {product.title}
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="flex gap-6">
          <div className="flex flex-col gap-4">
            {[ControllerMain, ControllerSide1, ControllerSide2, ControllerSide3, ControllerSide4].map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 bg-gray-100 flex items-center justify-center border
                  ${activeImage === img ? "border-secondary-2" : "border-transparent"}`}
              >
                <img src={img} alt={`PlayStation Controller ${index + 1}`} className="w-16 h-16 object-contain" />
              </button>
            ))}
          </div>

          <div className="flex-1 bg-gray-100 flex items-center justify-center p-10">
            <img src={activeImage} alt="PlayStation Controller" className="max-h-[350px] object-contain" />
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-2xl font-semibold">{product.title}</h1>

          <div className="flex items-center gap-2 text-sm">
            {product.rating.rate}
            <span className="text-gray-400">({product.rating.count} Reviews)</span>
            <span className="text-green-500 ml-2">In Stock</span>
          </div>

          <div className="text-2xl font-semibold">${product.price}</div>

          <p className="text-gray-600">{product.description}</p>

          <div className="flex items-center gap-4">
            <div className="flex border">
              <button className="px-4" onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}>
                -
              </button>

              <span className="px-6 py-2">{quantity}</span>

              <button className="px-4" onClick={() => setQuantity((q) => q + 1)}>
                +
              </button>
            </div>

            <Button variant="danger" size="lg">
              Buy Now
            </Button>
          </div>

          <div className="border border-gray-300 rounded p-4 space-y-4">
            <div className="flex items-start gap-3">
              <img src={TruckIcon} alt="Delivery" className="w-6 h-6" />
              <div>
                <strong>Free Delivery</strong>
                <p className="text-sm text-gray-500">Enter your postal code for Delivery Availability</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <img src={ReturnIcon} alt="Return" className="w-6 h-6" />
              <div>
                <strong>Return Delivery</strong>
                <p className="text-sm text-gray-500">Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ProductDetails;
