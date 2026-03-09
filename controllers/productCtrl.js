


export const getProduct = (req, res) => {
    res.status(200).json({ products: products });
  };

  
export const addProduct = async (req, res) => {
    console.log(req.file)
    const newProduct = new productModel({
      name: req.body.name,
      price: req.body.price,
      image: req.file.path
    });
    //console.log(newProduct);
  
    await productModel.insertOne({
      name: req.body.name,
      price: req.body.price,
      image:req.file.path,
    
  })
      .then(() => {
        res
          .status(201)
          .json({ message: "Produit cree avec succes", produit: newProduct });
      })
      .catch((error) => {
        res.status(500).json({
          message: "Erreur lors de la creation du produit",
          error: error.message,
        });
      });
  };
  