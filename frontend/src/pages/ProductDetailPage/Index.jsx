import ProductGallery from "../../pages/ProductDetailPage/ProductGallery";
import ProductInfo from "../../pages/ProductDetailPage/ProductInfo";
import ProductReviews from "../../pages/ProductDetailPage/ProductReviews";
import RelatedProducts from "../../pages/ProductDetailPage/RelatedProducts";

const ProductDetailPage = () => {
  return (
    <div>
      <ProductGallery />
      <ProductInfo />
      <ProductReviews />
      <RelatedProducts />
    </div>
  );
};

export default ProductDetailPage;
