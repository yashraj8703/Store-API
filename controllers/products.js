const Product = require("../models/product");

const getAllProducts = async (req, res) => {
  const { featured, name, company, price, sort, fields, numericFilters } =
    req.query;

  let queryObject = {};

  if (featured) {
    queryObject.featured = featured === "true";
  }

  if (name) {
    queryObject.name = name;
  }

  if (company) {
    queryObject.company = company;
  }
  if (price) {
    queryObject.price = price;
  }

  console.log(queryObject);
  /*
      MongoDB Query Being Built:
  
      Equivalent SQL:
  
      SELECT * FROM products
      WHERE featured = true
    */

  if (numericFilters) {
  // Step 1: Map API operators to MongoDB operators
  const operatorMap = {
    ">": "$gt",
    ">=": "$gte",
    "=": "$eq",
    "<": "$lt",
    "<=": "$lte",
  };

  // Step 2: Create regex to find operators in string
  const regEx = /\b(>|>=|=|<|<=)\b/g;

  // Step 3: Replace operators with MongoDB format
  let filters = numericFilters.replace(regEx, (match) => {
    return `-${operatorMap[match]}-`;
  });

  // Example conversion:
  // "price>1000" → "price-$gt-1000"

  // Step 4: Split multiple filters
  const options = ["price", "rating"]; // allowed numeric fields

  filters.split(",").forEach((item) => {
    const [field, operator, value] = item.split("-");

    // Only allow valid numeric fields
    if (options.includes(field)) {
      queryObject[field] = { [operator]: Number(value) };
    }
  });
}
  let result = Product.find(queryObject);

  // ---------------- SORT ----------------

  if (sort) {
    /*
      Adds sorting to the query.

      Example:
      ?sort=price

      Equivalent SQL:

      SELECT * FROM products
      WHERE featured = true
      ORDER BY price ASC
    */

    result = result.sort(sort);
  }

  // ---------------- EXECUTE QUERY ----------------

  /*
    Now the query runs in MongoDB.

    Equivalent SQL execution:
    "Run the SELECT query"
  */ // 'fields' comes from query params
  // Example: /api/products?fields=name,price,rating

  // Declare variable outside so it can be used later
  let fieldParams;

  // Check if client has requested specific fields
  if (fields) {
    // Convert comma-separated string into space-separated string
    // MongoDB select() expects space separated fields
    // Example: "name,price" → "name price"
    fieldParams = fields.split(",").join(" ");
  }

  // Apply select() to filter fields in the result
  // If fieldParams is undefined, Mongoose will return all fields
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  result = result.skip(skip).limit(limit);

  const products = await result.select(fieldParams);

  // Send response
  res.status(200).json({ products });
};

module.exports = { getAllProducts };
