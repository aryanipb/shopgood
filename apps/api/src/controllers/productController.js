import {
  findProductById,
  getFeaturedProductsList,
  listProducts
} from "../services/productService.js";

export async function getFeaturedProducts(_request, response) {
  response.json({
    products: await getFeaturedProductsList(),
    source: "api"
  });
}

export async function getProducts(request, response) {
  response.json(await listProducts(request.query));
}

export async function getProductById(request, response) {
  const product = await findProductById(request.params.productId);

  if (!product) {
    response.status(404).json({
      message: "Product not found"
    });
    return;
  }

  response.json({ product });
}
