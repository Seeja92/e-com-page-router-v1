import { GetServerSideProps, NextPage } from "next";
import Link from "next/link";
import Head from "next/head";
import { useDispatch, useSelector } from "react-redux";
import Styles from "./product.module.css";
import {
  addToCart,
  removeFromCart,
  updateTempQuantity,
  applyTempUpdate,
} from "../cartSlice";

// Define the product type
interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string;
}

// Props type for the page
interface ProductListProps {
  products: Product[];
  error?: string;
}

const ProductList: NextPage<ProductListProps> = ({ products, error }) => {
  if (error) {
    return <div style={{ color: "red" }}>Error: {error}</div>;
  }
  console.log("products fetched:", products);

  const dispatch = useDispatch();

  var classNameForProductList = [
    Styles.productlist,
    Styles.container,
    Styles.text,
  ].join(" ");
  return (
    <>
      <Head>
        <title>ProductList</title>
        <meta name="description" content="products page." />
      </Head>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand">
            <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-11f9e2.svg"></img>
          </a>

          <ul className="navbar-nav me-auto mb-2 mb-lg">
            <li className="nav-item">
              <Link
                // to={"/"}
                className="nav-link active"
                aria-current="page"
                href="/"
              >
                Home
              </Link>
            </li>
          </ul>

          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search"
              aria-label="Search"
              name="name"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
          <div className="nav-item text-dark">
            <Link
              // to={"/cart"}
              className="nav-link active"
              aria-current="page"
              href="/cart"
            >
              Cart
            </Link>
          </div>
        </div>
      </nav>

      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className={classNameForProductList}>
          {products.map((product) => (
            <div key={product.id}>
              <div>
                <img src={product.images} width={200} height={200} />

                <div>
                  <Link href={"/products/" + product.id}>{product.title}</Link>
                </div>

                <div>{product.price}</div>
                <div>{product.category}</div>
                <Link
                  className="nav-link active"
                  aria-current="page"
                  href="/Cart"
                >
                  <button
                    type="button"
                    onClick={() => dispatch(addToCart(product))}
                  >
                    Add To Cart
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

// Server-side data fetching
export const getServerSideProps: GetServerSideProps<
  ProductListProps
> = async () => {
  try {
    // Example API endpoint (replace with your backend API)
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`);
    }

    return { props: { products:data.products}, };

    // Map API data to our Product type
    const products: Product[] = data.map((item: any) => ({
      id: item.id,
      title: item.title,
      price: item.price,
      images: item.images,
      description: item.description,
    }));

    
  } catch (err: any) {
    return {
      props: {
        products: [],
        error: err.message || "Unknown error occurred",
      },
    };
  }
};

export default ProductList;
