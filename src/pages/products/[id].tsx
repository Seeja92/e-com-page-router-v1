import Image from "next/image";
import { useRouter } from "next/navigation";
import Head from "next/head";

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string;
}
import { GetServerSideProps, NextPage } from "next";

interface ProductPageProps {
  product?: Product;
  error?: string;
}

const ProductPage: NextPage<ProductPageProps> = ({ product, error }) => {
  if (error) {
    return <div style={{ padding: "20px", color: "red" }}>{error}</div>;
  }

  if (!product) {
    return <div style={{ padding: "20px" }}>Loading...</div>;
  }
  const router = useRouter();
  return (
    <>
      <Head>
        <title>{product.title}</title>
        <meta name="description" content="products page." />
      </Head>
      <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
        <h1>{product.title}</h1>
        <img src={product.images} alt={product.title} width={150} height={150} />
        <p>{product.description}</p>
        <h3>Price: ₹{product.price}</h3>
        <button
          type="button"
          onClick={() => {
            router.push("/productlist");
          }}
        >
          Go to Shopping
        </button>
      </div>
    </>
  );
};

// Server-side fetching for dynamic product
export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params as {id:string};
  console.log("context:", context);
  try {
    // Example: Replace with your real API endpoint
    const res = await fetch("https://dummyjson.com/products/" + id);

    console.log("data is :", res);
    if (!res.ok) {
      return { props: { error: "Product not found" } };
    }

    const data = await res.json();

    console.log("prodid data:", data);
    // Map API data to our Product type
    const product: Product = {
      id: data.id,
      title: data.title,
      description: data.description,
      price: data.price,
      images: data.images,
    };

    return { props: { product } };
  } catch (err) {
    return { props: { error: "Failed to load product" } };
  }
};

export default ProductPage;
